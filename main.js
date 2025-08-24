window.addEventListener('load', function()
{
	const	canvas = document.getElementById('canvas1');
	const	ctx = canvas.getContext('2d');

	canvas.width = 1280;
	canvas.height = 720;

	ctx.strokeStyle = 'white';
	ctx.lineWidth = 3;
	ctx.fillStyle = 'white';



	const	game = new Game(canvas);

	let		lastTime = 0;
	function animate(timeStamp)
	{
		const	deltaTime = timeStamp - lastTime;
		lastTime = timeStamp;
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		game.update(deltaTime / 1000)
		game.render(ctx);
		requestAnimationFrame(animate);
	}
	animate(0);

});
