import React, { useRef, useState } from "react";

const rhymes = [
  {
    title: "Twinkle Twinkle Little Star",
    audio: "/audio/twinkle.mp3",
    lyrics: `Twinkle, twinkle, little star,
How I wonder what you are.
Up above the world so high,
Like a diamond in the sky.

 When the blazing sun is gone,
When he nothing shines upon,
Then you show your little light,
Twinkle, twinkle, all the night.

 Then the traveller in the dark,
Thanks you for your tiny spark,
He could not see which way to go,
If you did not twinkle so.

 In the dark blue sky you keep,
And often through my curtains peep,
For you never shut your eye,
‘Till the sun is in the sky.

 As your bright and tiny spark,
Lights the traveller in the dark.
Though I know not what you are,
Twinkle, twinkle, little star.

 Twinkle, twinkle, little star.
How I wonder what you are.
Up above the world so high,
Like a diamond in the sky.

 Twinkle, twinkle, little star.
How I wonder what you are.
How I wonder what you are.`
  },
  {
    title: "Baa Baa Black Sheep",
    audio: "/audio/baa.mp3",
    lyrics: `Baa, baa, black sheep,
Have you any wool?
Yes sir, yes sir,
Three bags full;
One for the master,
And one for the dame,
And one for the little boy
Who lives down the lane.`
  },
  {
    title: "Mary Had a Little Lamb",
    audio: "/audio/lamb.mp3",
    lyrics: `Mary had a little lamb,
Little lamb, little lamb,
Mary had a little lamb,
Its fleece was white as snow.

 And everywhere that Mary went,
Mary went, Mary went,
Everywhere that Mary went,
The lamb was sure to go.

Ezoic
 It followed her to school one day,
School one day, school one day,
It followed her to school one day,
That was against the rule.

 It made the children laugh and play,
Laugh and play, laugh and play,
It made the children laugh and play
To see a lamb at school.

 And so the teacher turned it out,
Turned it out, turned it out,
And so the teacher turned it out,
But still it lingered near.

Ezoic
 And waited patiently about,
Patiently about, patiently about,
And waited patiently about,
Till Mary did appear.

 “Why does the lamb love Mary so?
Mary so? Mary so?
Why does the lamb love Mary so?”
The eager children cry.

 “Why, Mary loves the lamb, you know,
The lamb, you know, the lamb, you know!
Why, Mary loves the lamb, you know.”
The teacher did reply.`
  },
  {
    title: "The Wheels on the Bus",
    audio: "/audio/round.mp3",
    lyrics: `The wheels on the bus go round and round,
round and round,
round and round.
The wheels on the bus go round and round,
all through the town.

Ezoic
 The wipers on the bus go swish, swish, swish,
swish, swish, swish,
swish, swish, swish.
The wipers on the bus go swish, swish, swish,
all through the town.

 The horn on the bus goes beep, beep, beep
beep, beep, beep,
beep, beep, beep.
The horn on the bus goes beep, beep, beep,
all through the town.

 The doors on the bus go open and shut,
open and shut,
open and shut,
The doors on the bus go open and shut,
all through the town.

 The Driver on the bus says “Move on back,
move on back, move on back;”
The Driver on the bus says “Move on back”,
all through the town.

 The baby on the bus says “wah, wah, wah
wah, wah, wah,
wah, wah, wah”.
The baby on the bus says “wah, wah, wah”,
all through the town.

 The mommy on the bus says “shush, shush, shush;
shush, shush, shush,
shush, shush, shush.”
The mommy on the bus says “shush, shush, shush”
all through the town.`,
  },
  {
    title: "Jack and Jill went up the hill",
    audio: "/audio/jackjill.mp3",
    lyrics :  ` Jack and Jill went up the hill
To fetch a pail of water.
Jack fell down and broke his crown,
And Jill came tumbling after.

Ezoic
 Up Jack got and home did trot,
As fast as he could caper;
And went to bed and bound his head
With vinegar and brown paper.

 When Jill came in how she did grin
To see Jack’s paper plaster;
Mother vexed did whip her next
For causing Jack’s disaster. `
  },{
    title: "London Bridge is falling down",
    audio: "/audio/london.mp3",
    lyrics: `London Bridge is falling down,
Falling down, falling down.
London Bridge is falling down,
My fair lady.

Ezoic
 Build it up with wood and clay,
Wood and clay, wood and clay,
Build it up with wood and clay,
My fair lady.

 Wood and clay will wash away,
Wash away, wash away,
Wood and clay will wash away,
My fair lady.

 Build it up with bricks and mortar,
Bricks and mortar, bricks and mortar,
Build it up with bricks and mortar,
My fair lady.

Ezoic
 Bricks and mortar will not stay,
Will not stay, will not stay,
Bricks and mortar will not stay,
My fair lady.

 Build it up with iron and steel,
Iron and steel, iron and steel,
Build it up with iron and steel,
My fair lady.

Iron and steel will bend and bow,
Bend and bow, bend and bow,
Iron and steel will bend and bow,
My fair lady.

Build it up with silver and gold,
Silver and gold, silver and gold,
Build it up with silver and gold,
My fair lady.

Silver and gold will be stolen away,
Stolen away, stolen away,
Silver and gold will be stolen away,
My fair lady.

Set a man to watch all night,
Watch all night, watch all night,
Set a man to watch all night,
My fair lady.

Suppose the man should fall asleep,
Fall asleep, fall asleep,
Suppose the man should fall asleep?
My fair lady.

Give him a pipe to smoke all night,
Smoke all night, smoke all night,
Give him a pipe to smoke all night,
My fair lady.`
  }
]

function RhymeApp() {
  const [currentRhyme, setCurrentRhyme] = useState(null);
  const audioRef = useRef(null);

  const playRhyme = (rhyme) => {
    setCurrentRhyme(rhyme);
    if (audioRef.current) {
      audioRef.current.src = rhyme.audio;
      audioRef.current.play();
    }
  };

  const pauseRhyme = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", padding: "20px" }}>
      <h1 style={{ color: "#2c3e50" }}>🎶 Learn Rhymes 🎶</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {rhymes.map((rhyme, idx) => (
          <div
            key={idx}
            style={{
              border: "2px solid #3498db",
              borderRadius: "12px",
              padding: "20px",
              width: "250px",
              background: "#1184a1ff",
              cursor: "pointer"
            }}
          >
            <h2>{rhyme.title}</h2>
            <button
              onClick={() => playRhyme(rhyme)}
              style={{
                padding: "10px 20px",
                margin: "5px",
                fontSize: "16px",
                background: "#27ae60",
                color: "white",
                border: "none",
                borderRadius: "8px"
              }}
            >
              ▶ Play
            </button>
            <button
              onClick={pauseRhyme}
              style={{
                padding: "10px 20px",
                margin: "5px",
                fontSize: "16px",
                background: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "8px"
              }}
            >
              ⏸ Pause
            </button>
          </div>
        ))}
      </div>

      {currentRhyme && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "#845b0dff",
            borderRadius: "10px"
          }}
        >
          <h2 style={{ color: "#a8a2aaff" }}>{currentRhyme.title} - Lyrics</h2>
          <pre style={{ fontSize: "18px", whiteSpace: "pre-wrap", lineHeight: "1.6" }}>
            {currentRhyme.lyrics}
          </pre>
        </div>
      )}

      {/* Hidden audio player */}
      <audio ref={audioRef} />
    </div>
  );
}

export default RhymeApp;
