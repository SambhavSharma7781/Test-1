"use client";

type ImageInfo = {
  url: string;
  ready: boolean;
  error: boolean;
};

type Props = {
  name: string;
  images: ImageInfo[];
};

export default function Test1({ name, images }: Props) {
  return (
    <div className="bg-black text-white p-6 flex items-center" style={{ minWidth: "600px" }}>
      
      <div className="flex flex-wrap w-28 h-28 mr-6">
        {images.map((img, index) => (
          <div key={index} className="w-9 h-9 bg-yellow-500 rounded-full m-1 overflow-hidden flex items-center justify-center">
            {img.url ? (<img src={img.url} alt="" className="w-full h-full object-cover" />) : (
              <span className="text-black">+</span>
            )}
          </div>
        ))}
      </div>

      
      <div>
        <h2 className="text-2xl font-bold">{name}</h2>
        <p className="text-gray-300">Moradabad, Uttar Pradesh</p>
      </div>

    </div>
  );
}
