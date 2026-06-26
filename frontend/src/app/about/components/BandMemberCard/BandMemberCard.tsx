import React, { FunctionComponent } from "react";
import Image, { StaticImageData } from "next/image";

export interface BandMemberCardProps {
  name: string;
  role: string;
  strength: string;
  weakness: string;
  description: string;
  image: StaticImageData;
}

export const BandMemberCard: FunctionComponent<BandMemberCardProps> = ({
  name,
  role,
  strength,
  weakness,
  description,
  image,
}) => {
  return (
    <div
      className="flex flex-row p-4 border rounded-lg border-solid w-25"
      key={name}
    >
      <div className="flex flex-col w-3/4">
        <h2 className="font-extrabold text-lg mb-2">{name}</h2>
        <div className="flex flex-row">
          <h3 className="font-extrabold text-md mr-2">Role:</h3>
          <p>{role}</p>
        </div>
        <div className="flex flex-row">
          <h3 className="font-extrabold text-md mr-2">Strengths:</h3>
          <p>{strength}</p>
        </div>
        <div className="flex flex-row">
          <h3 className="font-extrabold text-md mr-2">Weaknesses:</h3>
          <p>{weakness}</p>
        </div>
        <div className="flex flex-col">
          <h3 className="font-extrabold text-md mr-2">Description:</h3>
          <p>{description}</p>
        </div>
      </div>
      <Image
        src={image}
        alt=""
        className="ml-auto w-1/2 object-cover border border-solid rounded-lg"
      />
    </div>
  );
};
