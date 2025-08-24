class Canvas
{
	constructor(container)
	{
		this.canvas = document.createElement('canvas');
		this.ctx = this.canvas.getContext('2d');
		
		this.container = container;
		this.container.appendChild(this.canvas);
		this.#resize();
		window.addEventListener('resize', () => this.#resize());
	}
	#resize()
	{
		this.canvas.width = this.container.clientWidth;
		this.canvas.height = this.container.clientHeight;
	}
	clear()
	{
		this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
	}
	drawRectAt(x, y, width, height, color)
	{
		this.ctx.fillStyle = color;
		this.ctx.fillRect(x, y, width, height);
	}
	setBackground(path)
	{
		this.canvas.style.background = 'url(' + path + ')';
		this.canvas.style.backgroundSize = '100% 100%';
		this.canvas.style.backgroundRepeat = 'no-repeat';
	}
}