"use client";

import { useState } from "react";

import MuxPlayer from "../components/mux-player";

export default function MuxPage() {
  const videos = {
    intro: "C56RCXfC1LY1DoQnPpNu65A2YRpd2PEduK3aKw1rqtY",
    approach: "02bholni9xDiB5zmY2gwhq2wwVBKF67SyCV1zdYqNNDA",
    loop: "chKGsXQURQE4u5QO9S2DPTR0201jY01NUfVAD6BnT006UMg",
    alpha: "sFavb1ZHU9RrR5G4F31z00yD601YfDk01dcqzB1dTnHUtc",
    bravo: "LVd02l8OmiP3g4CSmuq54y71sSd7cR8V8zCgZG4cK015I",
    charlie: "EKzWw5Cj93nNUqvLCu6aLqOXmeGP2hHH8D0200Q1WL7zs",
    delta: "6ugx8O9sCgfIVnmDlCyBSwU00gi5Eg01xj2l602VGBigws",
    education: "VvpS6R1HD7xbfaPqP00g1Lhm6CSWQSz00mtnrw1RYwYE8",
  };
  const [stage, setStage] = useState<string | undefined>();

  function firstAlarm() {
    setStage(" ");
  }

  return (
    <>
      {stage !== undefined && (
        <div className="flex flex-row justify-center mb-4 gap-4">
          <a
            href="#"
            onClick={() => setStage("approach")}
            className="btn btn-primary"
          >
            Approach
          </a>
          <a
            href="#"
            onClick={() => setStage("three-sixty")}
            className="btn btn-secondary"
          >
            360
          </a>
          <a
            href="#"
            onClick={() => setStage("education")}
            className="btn btn-success"
          >
            Education
          </a>
        </div>
      )}

      <MuxPlayer videos={videos} advance={stage} onIntroEnded={firstAlarm} />
    </>
  );
}
