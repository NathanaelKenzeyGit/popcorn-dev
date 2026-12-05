<?php

namespace App\Entity;

use Symfony\Component\Validator\Constraints as Assert;
use App\Repository\RateRepository;
use Doctrine\ORM\Mapping as ORM;
use Doctrine\DBAL\Types\Types;

#[ORM\Entity(repositoryClass: RateRepository::class)]
class Rate
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 80)]
    #[Assert\NotBlank(message: "Veuillez indiquer le nom du tarif.")]
    #[Assert\Length(max: 80, maxMessage: "Le nom du tarif ne doit pas dépasser {{ limit }} caractères.")]
    private ?string $label = null;

    #[ORM\Column(type: Types::DECIMAL, precision: 5, scale: 2)]
    #[Assert\NotNull(message: "Veuillez indiquer le prix.")]
    #[Assert\Range(min: 0, max: 100, notInRangeMessage: "Le prix doit être compris entre {{ min }} et {{ max }} €.", invalidMessage: "Le prix doit être un nombre, par exemple 9.50.")]
    private ?string $price = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $conditions = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getLabel(): ?string
    {
        return $this->label;
    }

    public function setLabel(?string $label): static
    {
        $this->label = $label;

        return $this;
    }

    public function getPrice(): ?string
    {
        return $this->price;
    }

    public function setPrice(?string $price): static
    {
        $this->price = $price;

        return $this;
    }

    public function getConditions(): ?string
    {
        return $this->conditions;
    }

    public function setConditions(?string $conditions): static
    {
        $this->conditions = $conditions;

        return $this;
    }
    // ! toArray : le tarif en tableau pour le JSON
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'label' => $this->label,
            'price' => $this->price,
            'conditions' => $this->conditions,
        ];
    }
}
