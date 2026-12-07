interface StatCardProps {
  title: string;
  amount: string;
  description: string;
}

function StatCard({
  title,
  amount,
  description,
}: StatCardProps) {
  return (
    <div className="rounded-3xl bg-slate-900 p-6 border border-slate-800 hover:border-white transition duration-300">
      <p className= " text-sm text-slate-400" >
        {title}
      </p>
      <p className="text-2xl font-bold text-white mt-2"  >
        {amount}
      </p>
      <p className="text-sm text-slate-500 mt-2"  >
        {description}
      </p>
    </div>
  );
}

export default StatCard;