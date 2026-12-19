const Hero = () => {
	return (
		<section className="max-w-3xl flex flex-col items-center text-center mx-auto my-6 gap-6 p-10">
			<img
				className="rounded-full w-64 h-64 border-4 border-stone-200 dark:border-stone-700 shadow-xl dark:shadow-black/50"
				src="/proto_mirage_pfp.jpg"
				alt="pfp"
				width={256}
				height={256}
			/>
			<div>
				<h1 className="my-2 text-4xl tracking-tight leading-[1.7]">
					Hello, I&apos;m The3D.
				</h1>
				<p className="dark:text-stone-450 text-base leading-[1.7] max-w-lg mx-auto text-balance">
					College Student studying in Computer Science. I like tech, games, and
					other stuff. Soon to be Class of{" "}
					<span className="line-through mr-1">MMXXIX</span>
					MMXXVIII.
					{/* TODO: Add socials here. */}
				</p>
			</div>
		</section>
	);
};

export default Hero;
