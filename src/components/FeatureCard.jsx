export default function FeatureCard({ icon, title, description, bgColor }) {
  return (
    <div className="bg-white rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 hover:border-green-200">
      <div className={`${bgColor} rounded-xl p-3 text-2xl`}>
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-gray-800 text-base">{title}</h3>
        <p className="text-gray-500 text-sm mt-1">{description}</p>
      </div>
    </div>
  );
}