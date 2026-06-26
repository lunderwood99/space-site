import React, { FunctionComponent } from "react";

import {
  BandMemberCard,
  BandMemberCardProps,
} from "../BandMemberCard/BandMemberCard";

import areteImg from "../../../../res/images/Arete-B404.jpg";
import loganImg from "../../../../res/images/Logan-LL.jpg";
import xavierImg from "../../../../res/images/Xavier-B404.jpg";
import markImg from "../../../../res/images/Mark-B404.jpg";

export interface BandMemberProps {}

export const BandMembers: FunctionComponent<BandMemberProps> = () => {
  const bandMembers: BandMemberCardProps[] = [
    {
      name: "Arête Reed",
      role: "Bass",
      strength: "Text",
      weakness: "Text",
      description: "Text",
      image: areteImg,
    },
    {
      name: "Logan Underwood",
      role: "Bass",
      strength: "Text",
      weakness: "Text",
      description: "Text",
      image: loganImg,
    },
    {
      name: "Mark Leveling",
      role: "Bass",
      strength: "Text",
      weakness: "Text",
      description: "Text",
      image: markImg,
    },
    {
      name: "Xavier Islam",
      role: "Bass",
      strength: "Text",
      weakness: "Text",
      description: "Text",
      image: xavierImg,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {bandMembers.map((bandMember) => (
        <BandMemberCard {...bandMember} />
      ))}
    </div>
  );
};
