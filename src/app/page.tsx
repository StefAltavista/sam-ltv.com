import Header from "@/components/Header";
import Link from "next/link";

export default function Home() {
  const link =
    "!text-black bg-white p-1 mb-8 transition duration-500 hover:!text-white hover:bg-black";
  const h1Section = "text-green-200 mt-16 pt-4 mb-8  border-t border-blue-100";
  return (
    <div id="home">
      <div className="home_section h-[100vh]">
        <Header />
      </div>
      <div id="intro" className="px-[10%]">
        <p className=" big_courier ">
          S.A.M. is a musician, sound designer, audio engineer and software
          developer based in Berlin. With a background in acoustic, live sound
          mixing and recording, as well as classical, electronic and industrial
          music, S. works across a wide spectrum of realityes, from theatre to
          club, film and live performances. Blending technology and art.
        </p>
        {/* <Image  */}
        <div className="big_courier flex flex-col "></div>
        <h1 className={h1Section}>Currently Open Projects:</h1>
        <br></br>
        <Link href="https://samltv.bandcamp.com/">
          {" "}
          <p className={link}>Sam LTV (Electronica Experimental Noise)</p>
        </Link>
        <Link href="https://soundcloud.com/sundsyndrome">
          <p className={link}>S.U.N.D.S. (Techno Noise Industrial)</p>
        </Link>
        <Link href="https://autonomaindustriale.bandcamp.com/">
          <p className={link}>
            WetDreams (Experimental Ambient Electroacoustic)
          </p>
        </Link>
        <Link href="https://autonomaindustriale.bandcamp.com/">
          <p className={link}>Autonoma Industriale (Label and Events)</p>
        </Link>
        <h1 className={h1Section}>Former Muscian of</h1>
        <Link href="https://naturkatastrophen.bandcamp.com/">
          <p className={link}>Natur Katastrophen (Post Hardcore Punk)</p>
        </Link>{" "}
        <Link href="/">
          <p className={link}>Jinx (Trip-hop Experimental)</p>
        </Link>{" "}
        <Link href="https://lamalamalama.bandcamp.com/music">
          <p className={link}>
            Lamalamalama (Pseudo-Punk Antipunk Post-punk and Telegraph)
          </p>
        </Link>
        <h1 className={h1Section}>Compositions</h1>
        <p>
          - Original Sound Track for the theatre piece `IOX` by Linda Jozefowsky
          and Salvatore Lieriti (2018, Berlin)
        </p>
        <div className="flex flex-col">
          <Link href=" https://www.youtube.com/watch?v=Z6NgL4Azal8">
            <p className="my-2 text-green-300">{"> Trailer"}</p>
          </Link>
          <Link href=" https://samltv.bandcamp.com/album/iox-ost">
            <p className={link}>{"> IOX OST"}</p>
          </Link>
        </div>
        <br></br>
        <br></br>
        <p>
          - Soundscapes for documentary `Peilhorn - Dein Drama in V Acted` by
          Sieva Diamantakos (2017, Berlin)
        </p>
        <div className="flex flex-col">
          <Link href=" https://www.youtube.com/watch?v=3KZICA3HwwQ">
            <p className="my-2 text-green-300">{"> Trailer"}</p>
          </Link>
          <Link href=" https://samltv.bandcamp.com/album/der-ziel">
            <p className={link}>{"> Peilhorn OST"}</p>
          </Link>
        </div>
        <br></br>
        <br></br>
        <p>
          - One original track for the documentary `Postcard from Ukraine` by
          Sieva Diamantakos (2016, Berlin)
        </p>
        <div className="flex flex-col">
          <Link href="https://www.youtube.com/watch?v=Y-2uKX5Wewo">
            <p className="my-2 text-green-300">{"> Trailer"}</p>
          </Link>

          <Link href="https://mubi.com/en/de/films/postcards-from-ukraine">
            <p className={link}>{"> Mubi"}</p>
          </Link>
        </div>
        <br></br>
        <br></br>
        <p>
          - Original Soundtrack and screenplay for Theatre piece `SUN` <br></br>
          (2010, Masetti Theatre - Fano IT)
        </p>
        <br></br>
        <br></br>
        <p>
          - Live music performer for Theatre Piece `Calamaris Odditorium` (2009
          Masetti Theatre - Fano IT)
        </p>
        <br></br>
        <br></br>
        <h1 className={h1Section}>Other Projects:</h1>
        <p className="mt-4 pb-2">Open source Web Based Synthesizer</p>
        <Link href="https://ultraviolet-synth.xyz">
          <p className={link}>{"> Ultraviolet Synth"}</p>
        </Link>
        <p className="mt-4 pb-2">Glitch art generator & NFT Minter</p>
        <Link href="https://wrong-image.xyz">
          <p className={link}>{"> WRONG/IMAGE"}</p>
        </Link>
      </div>

      <div id="homeBody"></div>
    </div>
  );
}
