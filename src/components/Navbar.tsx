import { Link } from "@tanstack/react-router";
import { Github, Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import PushNotificationManager from "./PushNotificationManager";
import { Button } from "./ui/button";

const Navbar = () => {
	const { theme, toggleTheme, mounted } = useTheme();

	return (
		<>
			{/* // TODO: Add hover animations */}
			<nav className="flex items-center justify-between sticky top-0 border-b py-2 px-4 sm:py-6 sm:px-10 backdrop-blur-md z-100 bg-white/90 dark:bg-midnight border-gray-200 dark:border-white/10">
				<span className="text-gray-900 dark:text-gray-100">The3D</span>
				<div className="flex gap-4 sm:gap-6 text-gray-600 dark:text-gray-500 text-sm items-center">
					<div className="hidden sm:flex items-center gap-6">
						<Link to="/">Home</Link>
						<Link to="/">Posts</Link>
					</div>
					<div className="flex items-center gap-2">
						<a href="https://github.com/RealThe3D/the3d-blog">
							<Button size="lg" variant="outline" aria-label="GitHub Logo">
								<Github />
								<span className="hidden sm:inline">GitHub</span>
							</Button>
						</a>
						<PushNotificationManager />
						<Button
							type="button"
							variant="ghost"
							size="icon"
							onClick={toggleTheme}
							aria-label="Theme switcher"
							disabled={!mounted}
							className={
								mounted
									? "cursor-pointer hover:text-black dark:hover:text-white"
									: "invisible"
							}
						>
							{mounted &&
								(theme === "light" ? (
									<Sun className="size-5" />
								) : (
									<Moon className="size-5" />
								))}
						</Button>
					</div>
				</div>
			</nav>
		</>
	);
};

export default Navbar;
