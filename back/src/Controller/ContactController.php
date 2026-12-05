<?php

namespace App\Controller;

use App\Dto\ContactMessage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

class ContactController extends AbstractController
{
    // ! sendContactMessage : POST /api/contact, valide le message du visiteur puis l'envoie par e-mail au cinéma
    #[Route('/api/contact', methods: ['POST'])]
    public function sendContactMessage(
        Request $request,
        ValidatorInterface $validator,
        MailerInterface $mailer,
        // ? Les deux adresses se lisent dans .env : elles changent d'un environnement à l'autre
        #[Autowire(env: 'MAILER_SENDER')] string $sender,
        #[Autowire(env: 'CONTACT_RECIPIENT')] string $recipient,
    ): JsonResponse {
        // ? Le corps JSON envoyé par React, lu champ par champ
        $payload = $request->getPayload();

        $contactMessage = new ContactMessage();
        $contactMessage->type = $payload->getString('type');
        $contactMessage->name = trim($payload->getString('name'));
        $contactMessage->email = trim($payload->getString('email'));
        $contactMessage->phone = trim($payload->getString('phone'));
        $contactMessage->message = trim($payload->getString('message'));

        // ? Les règles écrites dans ContactMessage (#[Assert\...])
        $errors = [];
        foreach ($validator->validate($contactMessage) as $violation) {
            // ? ??= garde le premier message quand un champ enfreint deux règles
            $errors[$violation->getPropertyPath()] ??= $violation->getMessage();
        }

        if ($errors !== []) {
            return $this->json(['errors' => $errors], 422);
        }

        $subject = 'Popcorn : question d\'un visiteur';
        if ($contactMessage->type === 'private_hire') {
            $subject = 'Popcorn : demande de privatisation';
        }

        $email = (new Email())
            ->from($sender)
            ->to($recipient)
            // ? Répondre au mail, c'est répondre au visiteur
            ->replyTo($contactMessage->email)
            ->subject($subject)
            ->text(
                "Nom : {$contactMessage->name}\n"
                    . "E-mail : {$contactMessage->email}\n"
                    . "Téléphone : {$contactMessage->phone}\n\n"
                    . $contactMessage->message
            );

        try {
            $mailer->send($email);
        } catch (TransportExceptionInterface) {
            // ? Resend n'a pas pris le mail : le visiteur doit le savoir
            return $this->json(['error' => 'Le message n\'a pas pu être envoyé.'], 502);
        }

        return $this->json(['sent' => true]);
    }
}
