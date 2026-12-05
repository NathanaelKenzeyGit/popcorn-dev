<?php

namespace App\Entity;

use App\Repository\ScreeningRepository;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: ScreeningRepository::class)]
class Screening
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column]
    #[Assert\NotNull(message: "Veuillez indiquer la date et l'heure de début.")]
    private ?\DateTimeImmutable $startsAt = null;

    #[ORM\Column(length: 10)]
    #[Assert\NotNull(message: "Veuillez choisir la version.")]
    #[Assert\Choice(choices: ["VF", "VOSTFR"], message: "La version doit être VF ou VOSTFR.")]
    private ?string $version = null;

    #[ORM\ManyToOne(inversedBy: 'screenings')]
    #[ORM\JoinColumn(nullable: false)]
    #[Assert\NotNull(message: "Veuillez choisir un film.")]
    private ?Movie $movie = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    #[Assert\NotNull(message: "Veuillez choisir une salle.")]
    private ?Room $room = null;

    #[ORM\Version]
    #[ORM\Column(type: 'integer')]
    private int $revision = 1;

    public function getRevision(): int
    {
        return $this->revision;
    }
    public function getId(): ?int
    {
        return $this->id;
    }

    public function getStartsAt(): ?\DateTimeImmutable
    {
        return $this->startsAt;
    }

    public function setStartsAt(?\DateTimeImmutable $startsAt): static
    {
        $this->startsAt = $startsAt;

        return $this;
    }

    public function getVersion(): ?string
    {
        return $this->version;
    }

    public function setVersion(?string $version): static
    {
        $this->version = $version;

        return $this;
    }

    public function getMovie(): ?Movie
    {
        return $this->movie;
    }

    public function setMovie(?Movie $movie): static
    {
        $this->movie = $movie;

        return $this;
    }

    public function getRoom(): ?Room
    {
        return $this->room;
    }

    public function setRoom(?Room $room): static
    {
        $this->room = $room;

        return $this;
    }

    // ! toArray : la séance en tableau pour le JSON, avec son film et sa salle
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'startsAt' => $this->startsAt->format(\DATE_ATOM),
            'version' => $this->version,
            'movie' => $this->movie->toArray(),
            'room' => $this->room->toArray(),
        ];
    }
}
