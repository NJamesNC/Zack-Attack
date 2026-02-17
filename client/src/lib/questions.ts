export interface Question {
  q: string;
  choices: string[];
  answer: string;
}

export const regularQuestions: Question[] = [
  {
    q: "In Star Wars (1977), what is the name of Han Solo's ship?",
    choices: ["A) Millennium Falcon", "B) X-Wing", "C) TIE Fighter", "D) Death Star"],
    answer: "A"
  },
  {
    q: "In Jaws (1975), what does Chief Brody famously say when he first sees the shark?",
    choices: ["A) 'We're gonna need a bigger net'", "B) 'We're gonna need a bigger boat'", "C) 'Get out of the water!'", "D) 'That's one big fish'"],
    answer: "B"
  },
  {
    q: "Which actor played Indiana Jones in Raiders of the Lost Ark (1981)?",
    choices: ["A) Tom Selleck", "B) Clint Eastwood", "C) Harrison Ford", "D) Mel Gibson"],
    answer: "C"
  },
  {
    q: "In The Terminator (1984), what year does the Terminator travel back to?",
    choices: ["A) 1984", "B) 1990", "C) 1982", "D) 1999"],
    answer: "A"
  },
  {
    q: "What is the name of the fictional African nation in Black Panther (2018)?",
    choices: ["A) Zamunda", "B) Genosha", "C) Wakanda", "D) Latveria"],
    answer: "C"
  },
  {
    q: "In Back to the Future (1985), what speed must the DeLorean reach to time travel?",
    choices: ["A) 100 mph", "B) 88 mph", "C) 75 mph", "D) 120 mph"],
    answer: "B"
  },
  {
    q: "Which director made the original Alien (1979)?",
    choices: ["A) James Cameron", "B) John Carpenter", "C) Ridley Scott", "D) Steven Spielberg"],
    answer: "C"
  },
  {
    q: "In The Princess Bride (1987), what is the name of the giant who says 'Anybody want a peanut?'",
    choices: ["A) Inigo", "B) Fezzik", "C) Vizzini", "D) Westley"],
    answer: "B"
  },
  {
    q: "In Mad Max: Fury Road (2015), what is the name of the warlord villain?",
    choices: ["A) Lord Humungus", "B) Immortan Joe", "C) Master Blaster", "D) The Toecutter"],
    answer: "B"
  },
  {
    q: "In Blade Runner (1982), what term is used for the bioengineered beings that Harrison Ford hunts?",
    choices: ["A) Androids", "B) Synthetics", "C) Replicants", "D) Clones"],
    answer: "C"
  }
];

export const starWarsQuestions: Question[] = [
  {
    q: "What is the name of Luke Skywalker's home planet?",
    choices: ["A) Alderaan", "B) Tatooine", "C) Dagobah", "D) Hoth"],
    answer: "B"
  },
  {
    q: "Who says 'May the Force be with you' first in the original Star Wars (1977)?",
    choices: ["A) Obi-Wan Kenobi", "B) Yoda", "C) General Dodonna", "D) Han Solo"],
    answer: "C"
  },
  {
    q: "What color is Luke Skywalker's lightsaber in Return of the Jedi?",
    choices: ["A) Blue", "B) Red", "C) Purple", "D) Green"],
    answer: "D"
  },
  {
    q: "What is the name of Boba Fett's ship?",
    choices: ["A) Slave I", "B) Razor Crest", "C) Ghost", "D) Punishing One"],
    answer: "A"
  },
  {
    q: "In The Empire Strikes Back, on what planet does Luke train with Yoda?",
    choices: ["A) Endor", "B) Hoth", "C) Dagobah", "D) Bespin"],
    answer: "C"
  },
  {
    q: "What species is Chewbacca?",
    choices: ["A) Wookiee", "B) Ewok", "C) Twi'lek", "D) Zabrak"],
    answer: "A"
  },
  {
    q: "What is the Clone Army of the Republic cloned from?",
    choices: ["A) Mace Windu", "B) Jango Fett", "C) Boba Fett", "D) Count Dooku"],
    answer: "B"
  },
  {
    q: "In Revenge of the Sith, on what planet does the final duel between Anakin and Obi-Wan take place?",
    choices: ["A) Coruscant", "B) Geonosis", "C) Mustafar", "D) Utapau"],
    answer: "C"
  },
  {
    q: "What is the name of the Emperor's Royal Guard's weapon in Return of the Jedi?",
    choices: ["A) Force pike", "B) Vibroblade", "C) Electro-staff", "D) Cortosis blade"],
    answer: "A"
  },
  {
    q: "In A New Hope, what is the exact weakness in the Death Star that the Rebels exploit?",
    choices: ["A) A faulty reactor core accessible from the surface", "B) An unshielded thermal exhaust port leading to the reactor", "C) A cracked hull panel near the equatorial trench", "D) An overloaded shield generator on the north pole"],
    answer: "B"
  }
];
