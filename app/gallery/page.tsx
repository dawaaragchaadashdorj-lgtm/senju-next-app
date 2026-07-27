import Image from "next/image";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="mb-10 text-center text-4xl font-bold">
        Anime Gallery
      </h1>

      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">

        <Image
          src="/images/naruto.webp"
          alt="Naruto"
          width={300}
          height={300}
          className="rounded-xl shadow-lg"
        />

        <Image
          src="/images/sasuke.jpg"
          alt="Sasuke"
          width={300}
          height={300}
          className="rounded-xl shadow-lg"
        />

        <Image
          src="/images/sakura.jpg"
          alt="Sakura"
          width={300}
          height={300}
          className="rounded-xl shadow-lg"
        />

        <Image
          src="/images/kakashi.jpg"
          alt="Kakashi"
          width={300}
          height={300}
          className="rounded-xl shadow-lg"
        />

      </div>

    </main>
  );
}