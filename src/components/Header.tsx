export function Header() {
  return (
    <header className="h-[120px] bg-(--color-bg-card-2) border-b border-(--color-border-light) flex items-center justify-between px-8">
      <h1 className="heading-xl">Predictive Staffing & Demand Forecast Dashboard</h1>
      
      <div className="flex items-center gap-6">
        <button className="w-[31px] h-[31px] hover:opacity-80 transition-opacity">
          <img src="/icons/search.png" alt="Search" className="w-full h-full" />
        </button>
        <button className="w-[29px] h-[33px] hover:opacity-80 transition-opacity">
          <img src="/icons/notifications.png" alt="Notifications" className="w-full h-full" />
        </button>
        <button className="w-[24px] h-[28px] hover:opacity-80 transition-opacity">
          <img src="/icons/user.png" alt="User" className="w-full h-full" />
        </button>
      </div>
    </header>
  );
}