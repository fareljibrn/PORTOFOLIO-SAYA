export default function About() {
  return (
      <div className="flex items-center justify-center bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full ">
        <div className="bg-black text-white rounded-lg p-6 text-center shadow-md">
          <h2 className="text-xl font-bold">SD</h2>
          <p>SDN Kemantrenrejo 1</p>
        </div>
        <div className="bg-black text-white rounded-lg p-6 text-center shadow-md">
          <h2 className="text-xl font-bold">SMP</h2>
          <p>SMPN Al - Yasini</p>
        </div>
        <div className="bg-black text-white rounded-lg p-6 text-center shadow-md">
          <h2 className="text-xl font-bold">SMK</h2>
          <p>SMKN 1 Purwosari</p>
        </div>
      </div>
    </div>
  );
}