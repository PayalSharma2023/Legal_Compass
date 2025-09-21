import { Scale } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface NavbarProps {
  showAuthButtons?: boolean;
}

const Navbar = ({ showAuthButtons = false }: NavbarProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Mock logout - in real app would clear auth tokens
    navigate("/auth");
  };

  return (
    <nav className="bg-card border-b border-border px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
            <Scale className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Legal Compass
          </span>
        </div>

        <div className="flex items-center space-x-8">
          <div className="hidden md:flex items-center space-x-6">
            <a href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
          </div>

          {showAuthButtons && (
            <button
              onClick={handleLogout}
              className="bg-muted text-muted-foreground px-4 py-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;