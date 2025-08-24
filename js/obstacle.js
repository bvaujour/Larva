class Obstacle
{
	constructor(game)
	{
		this.game = game;
		this.collisionRadius = 40;

		this.getValidLocoation();

		this.image = document.getElementById("obstacles");
		this.spriteWidth = 250;
		this.spriteHeight = 250;

		this.width = this.spriteWidth;
		this.height = this.spriteHeight;

		this.spriteX = this.collisionX - this.width * 0.5;
		this.spriteY = this.collisionY - this.height * 0.5 - 70;

		this.frameX = Math.floor(Math.random() * 4);
		this.frameY = Math.floor(Math.random() * 3);
	}
	draw(context)
	{
		context.drawImage(this.image, this.frameX * this.spriteWidth, this.frameY * this.spriteHeight, this.spriteWidth, this.spriteHeight, this.spriteX, this.spriteY, this.width, this.height);
		if (this.game.debug === true)
		{
			context.beginPath();
			context.arc(this.collisionX, this.collisionY, this.collisionRadius, 0, Math.PI * 2);
			context.globalAlpha = 0.5;
			context.fill();
			context.globalAlpha = 1;
			context.stroke();
		}
	}
	update()
	{

	}
	getValidLocoation()
	{
		const	minX = this.collisionRadius + this.game.pathSize;
		const	maxX = this.game.width - this.collisionRadius - this.game.pathSize;

		this.collisionX = minX + Math.random() * (maxX - minX);

		const	minY = this.collisionRadius + this.game.pathSize + this.game.topBound;
		const	maxY = this.game.height - this.collisionRadius - this.game.pathSize;

		this.collisionY = minY + Math.random() * (maxY - minY);
	}
}