<?php

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

// ? Le message du formulaire de contact : un objet sans table, qui porte les règles de chaque champ
class ContactMessage
{
    #[Assert\NotBlank(message: 'Choisissez le type de demande.')]
    #[Assert\Choice(choices: ['contact', 'private_hire'], message: 'Type de demande inconnu.')]
    public string $type = '';

    #[Assert\NotBlank(message: 'Indiquez votre nom.')]
    #[Assert\Length(max: 100, maxMessage: 'Le nom ne doit pas dépasser {{ limit }} caractères.')]
    public string $name = '';

    #[Assert\NotBlank(message: 'Indiquez votre e-mail.')]
    #[Assert\Email(message: 'Cet e-mail n\'est pas valide.')]
    #[Assert\Length(max: 180, maxMessage: 'L\'e-mail ne doit pas dépasser {{ limit }} caractères.')]
    public string $email = '';

    #[Assert\Length(max: 20, maxMessage: 'Le téléphone ne doit pas dépasser {{ limit }} caractères.')]
    public string $phone = '';

    #[Assert\NotBlank(message: 'Écrivez votre message.')]
    #[Assert\Length(min: 10, max: 2000, minMessage: 'Le message doit faire au moins {{ limit }} caractères.', maxMessage: 'Le message ne doit pas dépasser {{ limit }} caractères.')]
    public string $message = '';
}
