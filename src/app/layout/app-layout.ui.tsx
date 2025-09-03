import { Outlet } from '@tanstack/react-router';

export const AppLayout = () => {
	return (
		<div>
			<header>Main Header</header>
			<h1>Main Layout</h1>
			<Outlet />
			<footer>Main Footer</footer>
		</div>
	);
};
