import heroImage from "../assets/mjy15.jpg";

export default function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 text-center px-6">
        <h1 className="text-white font-bold uppercase tracking-wide leading-tight text-5xl md:text-7xl lg:text-8xl">
          HELLO WORLD,
          <br />
          I'M UJJWAL JHARIYA.
        </h1>

        <p className="mt-6 text-white text-lg md:text-2xl font-light">
          Full Stack Developer
        </p>
      </div>
    </section>
  );
}