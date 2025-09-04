// src/data/captains.js
import hashimImg from "../assets/players/hashim.png";
import abdulImg from "../assets/players/ar.png";
import mujahidImg from "../assets/players/mujahid.png";

const captains = [
  {
    id: 1,
    name: "Mujahid Saleem",
    jersey: 18,
    role: "Captain, Right-hand Batsman",
    battingStyle: "Right-hand",
    captain: true,
    era: "2019 - Present",
    highlights: [
      "Official captain of Red Wings",
      "Won multiple series for Red Wings",
      "Known for excellent captaincy and tactical skills",
      "Memorable bowling figures: 6/18 vs Khori XI",
      "Indoor matches unbeaten under his captaincy"
    ],
    img: mujahidImg
  },
  {
    id: 2,
    name: "Hashim Ahmad",
    jersey: 25,
    role: "Former Captain, Batsman",
    battingStyle: "Right-hand",
    captain: false,
    era: "2019 (Early part)",
    highlights: [
      "First official captain of Red Wings",
      "Led Red Wings to their first match win",
      "Gave up captaincy to focus on batting",
      "Highest run scorer and first century scorer (103 vs Royal Stars, 2021)"
    ],
    img: hashimImg
  },
  {
    id: 3,
    name: "AbdulRehman",
    jersey: 7,
    role: "Vice-Captain, Wicket Keeper Batsman",
    battingStyle: "Right-hand",
    viceCaptain: true,
    era: "2019 - Present",
    highlights: [
      "Vice-Captain supporting the captaincy",
      "Scored the first 50 for Red Wings",
      "Memorable innings where he attempted 3 runs but couldn’t complete",
      "Key player in Lahore Motorway Series win"
    ],
    img: abdulImg
  }
];

export default captains;
