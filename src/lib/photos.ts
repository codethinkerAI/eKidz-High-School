// Authentic eKIDZ photographs sourced from ekidzhighschool.com
import expoChemA from "@/assets/photos/expo-chem.jpg.asset.json";
import expoCityA from "@/assets/photos/expo-city.jpg.asset.json";
import expoGirlsA from "@/assets/photos/expo-girls.jpg.asset.json";
import expoHallA from "@/assets/photos/expo-hall.jpg.asset.json";
import expoKg1A from "@/assets/photos/expo-kg-1.jpg.asset.json";
import expoKg2A from "@/assets/photos/expo-kg-2.jpg.asset.json";
import expoKg3A from "@/assets/photos/expo-kg-3.jpg.asset.json";
import expoKg4A from "@/assets/photos/expo-kg-4.jpg.asset.json";
import expoLabA from "@/assets/photos/expo-lab.jpg.asset.json";
import expoSolarA from "@/assets/photos/expo-solar.jpg.asset.json";
import graduation1A from "@/assets/photos/graduation-1.jpg.asset.json";
import graduation2A from "@/assets/photos/graduation-2.jpg.asset.json";
import hifzClassA from "@/assets/photos/hifz-class.jpg.asset.json";
import karate1A from "@/assets/photos/karate-1.jpg.asset.json";
import karate2A from "@/assets/photos/karate-2.jpg.asset.json";
import karate3A from "@/assets/photos/karate-3.jpg.asset.json";
import karate4A from "@/assets/photos/karate-4.jpg.asset.json";
import logoA from "@/assets/photos/logo.png.asset.json";
import scienceChampsA from "@/assets/photos/science-champs.jpg.asset.json";
import slcModelsA from "@/assets/photos/slc-models.jpg.asset.json";
import slcWorkshopA from "@/assets/photos/slc-workshop.jpg.asset.json";
import sportsAwardA from "@/assets/photos/sports-award.jpg.asset.json";
import sportsBoysA from "@/assets/photos/sports-boys.jpg.asset.json";
import sportsFormationA from "@/assets/photos/sports-formation.jpg.asset.json";
import sportsGirlsA from "@/assets/photos/sports-girls.jpg.asset.json";
import sportsHumanPyramidA from "@/assets/photos/sports-human-pyramid.jpg.asset.json";
import sportsMedalistsA from "@/assets/photos/sports-medalists.jpg.asset.json";
import sportsPodiumA from "@/assets/photos/sports-podium.jpg.asset.json";
import sportsPyramidA from "@/assets/photos/sports-pyramid.jpg.asset.json";
import sportsRings2A from "@/assets/photos/sports-rings-2.jpg.asset.json";
import sportsRingsA from "@/assets/photos/sports-rings.jpg.asset.json";
import sportsStageA from "@/assets/photos/sports-stage.jpg.asset.json";
import sportsTeamA from "@/assets/photos/sports-team.jpg.asset.json";

const ASSET_ORIGIN = "https://ekidz-bright-futures-academy.lovable.app";
const asset = (url: string) => (url.startsWith("/__l5e/") ? `${ASSET_ORIGIN}${url}` : url);

export const photos = {
  expoChem: asset(expoChemA.url),
  expoCity: asset(expoCityA.url),
  expoGirls: asset(expoGirlsA.url),
  expoHall: asset(expoHallA.url),
  expoKg1: asset(expoKg1A.url),
  expoKg2: asset(expoKg2A.url),
  expoKg3: asset(expoKg3A.url),
  expoKg4: asset(expoKg4A.url),
  expoLab: asset(expoLabA.url),
  expoSolar: asset(expoSolarA.url),
  graduation1: asset(graduation1A.url),
  graduation2: asset(graduation2A.url),
  hifzClass: asset(hifzClassA.url),
  karate1: asset(karate1A.url),
  karate2: asset(karate2A.url),
  karate3: asset(karate3A.url),
  karate4: asset(karate4A.url),
  logo: asset(logoA.url),
  scienceChamps: asset(scienceChampsA.url),
  slcModels: asset(slcModelsA.url),
  slcWorkshop: asset(slcWorkshopA.url),
  sportsAward: asset(sportsAwardA.url),
  sportsBoys: asset(sportsBoysA.url),
  sportsFormation: asset(sportsFormationA.url),
  sportsGirls: asset(sportsGirlsA.url),
  sportsHumanPyramid: asset(sportsHumanPyramidA.url),
  sportsMedalists: asset(sportsMedalistsA.url),
  sportsPodium: asset(sportsPodiumA.url),
  sportsPyramid: asset(sportsPyramidA.url),
  sportsRings2: asset(sportsRings2A.url),
  sportsRings: asset(sportsRingsA.url),
  sportsStage: asset(sportsStageA.url),
  sportsTeam: asset(sportsTeamA.url),
} as const;

export type PhotoKey = keyof typeof photos;
