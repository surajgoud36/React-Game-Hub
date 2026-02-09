import tenziesImage from "../assets/tenziesgame.png";
import endgame from "../assets/endgame.png";
import quizApp from "../assets/quizApp.png";
export const games = [
  {
    id: 1,
    title: "Tenzies",
    description:
      "Roll until all dice are the same. Click each die to freeze it at its current value between rolls.",
    difficulty: "Easy",
    image: tenziesImage,
    link: "https://tenziesgame-ten.vercel.app/",
  },
  {
    id: 2,
    title: "Assembly: Endgame",
    description:
      "A React application, where i have created the hangman game in a new style. We need to save the programming languages of the world and every wrong guess would wipe one language from the face of the Earth!",
    difficulty: "medium",
    image: endgame,
    link: "https://wordguessreact.vercel.app/",
  },
  {
    id: 3,
    title: "Quiz App",
    description:
      "I have built a fully automated quiz application that fetches new set of questions from the Open Trivia API , that allows the user to have as many attempts as he/she prefers with instant feedback.",
    difficulty: "Easy",
    image: quizApp,
    link: "https://quizappreact-eosin.vercel.app/",
  },
];
