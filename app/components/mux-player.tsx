"use client";

import { useEffect, useEffectEvent, useState } from "react";
import MuxPlayer from "@mux/mux-player-react";
import "@mux/mux-player/themes/minimal";

export default function MuxPlayerComponent(props: {
  videos: {
    intro: string;
    approach: string;
    loop: string;
    alpha: string;
    bravo: string;
    charlie: string;
    delta: string;
    education: string;
  };
  onIntroEnded: () => void;
  advance?: string;
}) {
  const playlists = [
    [props.videos.intro, props.videos.approach, props.videos.loop],
    [
      props.videos.bravo,
      props.videos.charlie,
      props.videos.delta,
      props.videos.alpha,
      props.videos.loop,
    ],
    [props.videos.education, props.videos.loop],
  ];

  const [playlistIndex, setPlaylistIndex] = useState(
    props.advance === "education" ? 2 : props.advance === "three-sixty" ? 1 : 0,
  );
  const [videoIndex, setVideoIndex] = useState(
    props.advance === "approach" ? 1 : 0,
  );

  const updatePlaylist = useEffectEvent(() => {
    if (props.advance === "education" && playlistIndex !== 2) {
      setPlaylistIndex(2);
      setVideoIndex(0);
    } else if (props.advance === "three-sixty" && playlistIndex !== 1) {
      setPlaylistIndex(1);
      setVideoIndex(0);
    } else if (
      props.advance === "approach" &&
      playlistIndex === 0 &&
      videoIndex !== 1
    ) {
      setPlaylistIndex(0);
      setVideoIndex(1);
    }
  });

  useEffect(() => {
    if (
      props.advance &&
      ["education", "three-sixty", "approach"].includes(props.advance)
    ) {
      updatePlaylist();
    }
  }, [props.advance]);

  function advancePlaylist() {
    if (playlists[playlistIndex][videoIndex] === props.videos.loop) {
      // looping video, do nothing
      return;
    }
    if (playlists[playlistIndex][videoIndex + 1]) {
      if (playlists[playlistIndex][videoIndex] === props.videos.intro) {
        props.onIntroEnded();
      } else {
        setVideoIndex((oldVal) => oldVal + 1);
      }
    }
  }

  return (
    // <div
    //   onClick={(e) => {
    //     e.stopPropagation();
    //     console.log(e);
    //     console.log("clicked");
    //   }}
    //   style={{ pointerEvents: "none" }}
    // >
    <MuxPlayer
      nohotkeys
      playbackId={playlists[playlistIndex][videoIndex]}
      key={`${playlistIndex}-${videoIndex}`}
      accentColor="#5c0115"
      autoPlay
      onEnded={advancePlaylist}
      loop={Boolean(playlists[playlistIndex][videoIndex] === props.videos.loop)}
      // style={{ pointerEvents: "auto" }}
    />
    // </div>
  );
}
