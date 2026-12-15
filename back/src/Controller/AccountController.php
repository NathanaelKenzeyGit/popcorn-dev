<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Constraints as Assert;
use Symfony\Component\Validator\Validator\ValidatorInterface;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

class AccountController extends ApiController
{
    // ! registerUser : POST /api/register, crée le compte membre (mot de passe haché) et ouvre la session
    #[Route('/api/register', methods: ['POST'])]
    public function registerUser(
        Request $request,
        ValidatorInterface $validator,
        UserPasswordHasherInterface $hasher,
        EntityManagerInterface $entityManager,
        Security $security,
    ): JsonResponse {
        $payload = $request->getPayload();
        // ? Le mot de passe en clair reste dans cette variable : il ne touche jamais l'entité
        $password = $payload->getString('password');

        $user = new User();
        $user->setEmail(trim($payload->getString('email')));
        $user->setNickname(trim($payload->getString('nickname')));
        // ? Le rôle n'est jamais lu dans le JSON : un compte créé ici est toujours un membre
        $user->setRegisteredAt(new \DateTimeImmutable());

        // ? Les règles écrites dans User (#[Assert\...] et #[UniqueEntity])
        $violations = $validator->validate($user);

        // ? Le mot de passe n'est pas une propriété validée de User (on n'y garde que le hachage) : ses règles sont ici
        $passwordRules = [
            new Assert\Length(min: 10, max: 128, minMessage: 'Le mot de passe doit faire au moins {{ limit }} caractères.', maxMessage: 'Le mot de passe ne doit pas dépasser {{ limit }} caractères.'),
            new Assert\Regex(pattern: '/[A-Z]/', message: 'Le mot de passe doit contenir une majuscule.'),
            new Assert\Regex(pattern: '/[0-9]/', message: 'Le mot de passe doit contenir un chiffre.'),
            new Assert\Regex(pattern: '/[^a-zA-Z0-9]/', message: 'Le mot de passe doit contenir un caractère spécial.'),
        ];

        // ? atPath("password") range ces erreurs sous le champ "password", puis addAll les ajoute à la liste de User
        $violations->addAll(
            $validator->startContext()->atPath('password')->validate($password, $passwordRules)->getViolations()
        );
        // ? La confirmation doit être identique (===) au mot de passe : IdenticalTo compare sans conversion de type
        // ? atPath("passwordConfirmation") range l'erreur sous le 2e champ, addAll l'ajoute à la même liste
        $violations->addAll(
            $validator->startContext()->atPath("passwordConfirmation")->validate($payload->getString("passwordConfirmation"), new Assert\IdenticalTo(value: $password, message: "Les deux mots de passe ne correspondent pas."))->getViolations()
        );

        // ? Une seule liste : ApiController la transforme en réponse 422
        $rejection = $this->rejectIfEntityInvalid($violations);
        if ($rejection !== null) {
            return $rejection;
        }
        // ? Empreinte à sens unique : la base ne contient jamais le mot de passe
        $user->setPassword($hasher->hashPassword($user, $password));
        $entityManager->persist($user);
        $entityManager->flush();

        // ? Ouvre la session tout de suite : la personne n'a pas à se reconnecter
        $security->login($user);

        return $this->json($this->userToArray($user), 201);
    }

    // ! loginUser : POST /api/login, rend le compte connecté après la vérification de json_login
    // ? json_login a déjà vérifié l'e-mail et le mot de passe avant d'arriver ici
    #[Route('/api/login', methods: ['POST'])]
    public function loginUser(#[CurrentUser] ?User $user): JsonResponse
    {
        // ? On arrive ici sans utilisateur si la requête n'était pas du JSON
        if ($user === null) {
            return $this->json(['error' => 'Envoyez votre e-mail et votre mot de passe.'], 401);
        }

        return $this->json($this->userToArray($user));
    }

    // ! showCurrentUser : GET /api/current-user, rend le compte de la personne connectée
    // ? Qui est connecté ? React pose la question au chargement de chaque page
    #[Route('/api/current-user', methods: ['GET'])]
    #[IsGranted('IS_AUTHENTICATED')]
    public function showCurrentUser(#[CurrentUser] User $user): JsonResponse
    {
        return $this->json($this->userToArray($user));
    }

    // ! deleteCurrentUser : DELETE /api/current-user, supprime le compte de la personne connectée (204)
    // ? Pas d'id dans l'adresse : #[CurrentUser] donne le compte de la session, personne ne peut viser celui d'un autre
    #[Route("/api/current-user", methods: ['DELETE'])]
    #[IsGranted('IS_AUTHENTICATED')]
    public function deleteCurrentUser(#[CurrentUser] User $user, EntityManagerInterface $entityManager, Security $security): Response
    {
        // ? Sans gérant, plus personne ne gère films et séances : refus avant toute suppression (403)
        if ($this->isGranted('ROLE_MANAGER')) {
            return $this->json(["error" => "Le compte du gérant ne peut pas être supprimé."], 403);
        }

        // ? Ses envies partent avec lui : ON DELETE CASCADE sur wish.user_id
        $entityManager->remove($user);
        $entityManager->flush();
        // ? Ferme la session, sinon elle garde un compte qui n'existe plus (500 à la requête suivante)
        // ? false : pas de jeton CSRF de déconnexion à vérifier, le front n'en envoie pas
        $security->logout(false);

        // ? 204 n'a pas de corps
        return new Response(null, 204);
    }

    // ! logoutUser : POST /api/logout, la déconnexion, faite par le pare-feu
    // ? Le pare-feu intercepte cette adresse : ce code ne s'exécute jamais
    #[Route('/api/logout', name: 'api_logout', methods: ['POST'])]
    public function logoutUser(): never
    {
        throw new \LogicException('Intercepté par le pare-feu.');
    }

    // ! userToArray : le compte en tableau pour le JSON (id, e-mail, pseudo, rôles)
    // ? Ce qu'on montre d'un compte : jamais le mot de passe, même haché
    private function userToArray(User $user): array
    {
        return [
            'id' => $user->getId(),
            'email' => $user->getEmail(),
            'nickname' => $user->getNickname(),
            'roles' => $user->getRoles(),
        ];
    }
}
