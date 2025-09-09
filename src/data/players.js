// src/data/players.js

// Import all player images
import hashimImg from "../assets/players/hashim.png";
import hanzlaImg from "../assets/players/hanzla.png";
import abdulImg from "../assets/players/ar.png";
import mujahidImg from "../assets/players/mujahid.png";
import amanImg from "../assets/players/aman.png";
import numanImg from "../assets/players/numan.png";
import farhanImg from "../assets/players/farhan.png";
import ahmadBaigImg from "../assets/players/baig.png";
import mateenImg from "../assets/players/mateen.png";
import sheriImg from "../assets/players/sheri.png";
import hamzaImg from "../assets/players/hamza.png";
import akramImg from "../assets/players/ahmad.png";
import shaniImg from "../assets/players/shani.jpg";
import hashaamImg from "../assets/players/hashaam.jpg";

const players = [
  {
    id: 1,
    name: "Hashim Qureshi",
    jersey: 25,
    role: "Batsman",
    battingStyle: "Right-hand",
    highlights: [
      "Best batsman of Red Wings",
      "Highest run scorer",
      "First century scorer (103 vs Royal Stars, 2021)"
    ],
    img: hashimImg
  },
  {
    id: 13,
    name: "Hanzla Mansoor",
    jersey: 24,
    role: "Bowler",
    bowlingStyle: "Right-leg Spin",
    highlights: ["Took a hattrick"],
    img: hanzlaImg
  },
  {
    id: 3,
    name: "AbdulRehman",
    jersey: 7,
    role: "Wicket Keeper Batsman",
    battingStyle: "Right-hand",
    highlights: [
      "First 50 scorer for Red Wings"
    ],
    viceCaptain: true,
    img: abdulImg
  },
  {
    id: 4,
    name: "Aman",
    jersey: 17,
    role: "Batsman",
    battingStyle: "Right-hand",
    highlights: ["Most sixes in Red Wings history"],
    img: amanImg
  },
  {
    id: 7,
    name: "Numan Ahsan",
    jersey: 5,
    role: "Bowler",
    bowlingStyle: "Right-arm Fast",
    highlights: ["Debut wicket on first ball"],
    img: numanImg
  },
  {
    id: 8,
    name: "Farhan Kharl",
    jersey: 9,
    role: "Bowler",
    bowlingStyle: "Right-arm Off Spin",
    highlights: ["Known for taking wicket on first ball in every match"],
    img: farhanImg
  },
  {
    id: 12,
    name: "Ahmad Baig",
    jersey: 8,
    role: "All-Rounder",
    battingStyle: "Left-hand",
    highlights: [
      "Handy match winner with both bat and ball",
      "Memorable partnership with Hamza during top order collapse"
    ],
    img: ahmadBaigImg
  },
  {
    id: 11,
    name: "Mujahid Saleem",
    jersey: 18,
    role: "Captain, Batsman",
    battingStyle: "Right-hand",
    highlights: [
      "Official captain of Red Wings",
      "Multiple series wins",
      "Excellent captaincy skills",
      "Memorable bowling figures 6/18 vs Khori XI"
    ],
    captain: true,
    img: mujahidImg
  },
  {
    id: 6,
    name: "Abdul Mateen",
    jersey: 10,
    role: "All-Rounder",
    battingStyle: "Right-hand",
    highlights: ["Attacking bowler with good lengths", "Powerful hitting skills"],
    img: mateenImg
  },
  {
    id: 5,
    name: "Sheri Gujjar",
    jersey: 55,
    role: "All-Rounder (Opener)",
    battingStyle: "Left-hand",
    bowlingStyle: "Unorthodox Spin",
    highlights: ["Handy in opening innings", "Scored 100 twice in career"],
    img: sheriImg
  },
  {
    id: 9,
    name: "Hamza Intezar",
    jersey: 29,
    role: "All-Rounder",
    battingStyle: "Right-hand",
    bowlingStyle: "Right-arm Leg Spin",
    highlights: ["Best fielder in the team", "Memorable partnership with Ahmad Baig"],
    img: hamzaImg
  },
  {
    id: 2,
    name: "Ahmad Akram",
    jersey: 14,
    role: "Bowler",
    bowlingStyle: "Right-arm Fast",
    highlights: [
      "Best bowler after powerplay",
      "Best bowling figures by a fast bowler"
    ],
    img: akramImg
  },
    {
    id: 14,
    name: "Shani",
    jersey: 55,
    role: "All-Rounder",
    battingStyle: "Left-hand",
    highlights: [
      "Match Winner of Red Wings",
      "Handy in Middle order",
      
    ],
    img: shaniImg
  },
    {
    id: 10,
    name: "Hashaam Ahmad",
    jersey: 10,
    role: "Bowler",
    bowlingStyle: "Right-hand Fast",
    highlights: [
     "Opening Bowler of Red Wings",
     "Youngest Player"
    ],
    img: hashaamImg
  }
];

export default players;
