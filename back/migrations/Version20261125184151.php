<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261125184151 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE avis (id INT AUTO_INCREMENT NOT NULL, note SMALLINT NOT NULL, commentaire LONGTEXT DEFAULT NULL, date_publication DATETIME NOT NULL, film_id INT NOT NULL, auteur_id INT DEFAULT NULL, UNIQUE INDEX UNIQ_AVIS_FILM_AUTEUR (film_id, auteur_id), INDEX IDX_8F91ABF0567F5183 (film_id), INDEX IDX_8F91ABF060BB6FE6 (auteur_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE demande (id INT AUTO_INCREMENT NOT NULL, type VARCHAR(20) NOT NULL, statut VARCHAR(20) NOT NULL, nom VARCHAR(100) NOT NULL, email VARCHAR(180) NOT NULL, telephone VARCHAR(20) DEFAULT NULL, message LONGTEXT NOT NULL, date_souhaitee DATE DEFAULT NULL, date_envoi DATETIME NOT NULL, salle_id INT DEFAULT NULL, INDEX IDX_2694D7A5DC304035 (salle_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE envie (id INT AUTO_INCREMENT NOT NULL, date_ajout DATETIME NOT NULL, utilisateur_id INT NOT NULL, film_id INT NOT NULL, UNIQUE INDEX UNIQ_ENVIE_UTILISATEUR_FILM (utilisateur_id, film_id), INDEX IDX_9592DECBFB88E14F (utilisateur_id), INDEX IDX_9592DECB567F5183 (film_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE signalement (id INT AUTO_INCREMENT NOT NULL, motif VARCHAR(255) NOT NULL, date_signalement DATETIME NOT NULL, statut VARCHAR(20) NOT NULL, auteur_id INT NOT NULL, avis_id INT NOT NULL, INDEX IDX_F4B5511460BB6FE6 (auteur_id), INDEX IDX_F4B55114197E709F (avis_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE utilisateur (id INT AUTO_INCREMENT NOT NULL, email VARCHAR(180) NOT NULL, roles JSON NOT NULL, password VARCHAR(255) NOT NULL, pseudo VARCHAR(50) NOT NULL, date_inscription DATETIME NOT NULL, UNIQUE INDEX UNIQ_IDENTIFIER_EMAIL (email), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE avis ADD CONSTRAINT FK_8F91ABF0567F5183 FOREIGN KEY (film_id) REFERENCES film (id)');
        $this->addSql('ALTER TABLE avis ADD CONSTRAINT FK_8F91ABF060BB6FE6 FOREIGN KEY (auteur_id) REFERENCES utilisateur (id) ON DELETE SET NULL');
        $this->addSql('ALTER TABLE demande ADD CONSTRAINT FK_2694D7A5DC304035 FOREIGN KEY (salle_id) REFERENCES salle (id)');
        $this->addSql('ALTER TABLE envie ADD CONSTRAINT FK_9592DECBFB88E14F FOREIGN KEY (utilisateur_id) REFERENCES utilisateur (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE envie ADD CONSTRAINT FK_9592DECB567F5183 FOREIGN KEY (film_id) REFERENCES film (id)');
        $this->addSql('ALTER TABLE signalement ADD CONSTRAINT FK_F4B5511460BB6FE6 FOREIGN KEY (auteur_id) REFERENCES utilisateur (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE signalement ADD CONSTRAINT FK_F4B55114197E709F FOREIGN KEY (avis_id) REFERENCES avis (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE avis DROP FOREIGN KEY FK_8F91ABF0567F5183');
        $this->addSql('ALTER TABLE avis DROP FOREIGN KEY FK_8F91ABF060BB6FE6');
        $this->addSql('ALTER TABLE demande DROP FOREIGN KEY FK_2694D7A5DC304035');
        $this->addSql('ALTER TABLE envie DROP FOREIGN KEY FK_9592DECBFB88E14F');
        $this->addSql('ALTER TABLE envie DROP FOREIGN KEY FK_9592DECB567F5183');
        $this->addSql('ALTER TABLE signalement DROP FOREIGN KEY FK_F4B5511460BB6FE6');
        $this->addSql('ALTER TABLE signalement DROP FOREIGN KEY FK_F4B55114197E709F');
        $this->addSql('DROP TABLE avis');
        $this->addSql('DROP TABLE demande');
        $this->addSql('DROP TABLE envie');
        $this->addSql('DROP TABLE signalement');
        $this->addSql('DROP TABLE utilisateur');
    }
}
