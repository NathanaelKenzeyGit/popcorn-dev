<?php

namespace App;

use Symfony\Bundle\FrameworkBundle\Kernel\MicroKernelTrait;
use Symfony\Component\HttpKernel\Kernel as BaseKernel;

class Kernel extends BaseKernel
{
    use MicroKernelTrait;

    // ! getAllowedEnvs : les environnements où l'application accepte de démarrer
    /**
     * @return list<string> An array of allowed values for APP_ENV
     */
    private function getAllowedEnvs(): array
    {
        return ['prod', 'dev', 'test'];
    }
    // ! boot : au démarrage, règle le fuseau horaire sur Paris
    public function boot(): void
    {
        // ! Les horaires du cinéma sont ceux de Paris, quel que soit le réglage du serveur
        date_default_timezone_set('Europe/Paris');
        parent::boot();
    }
}
