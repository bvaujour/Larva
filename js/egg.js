class Egg
{
	constructor(game)
	{
		this.game = game;
		this.collisionRadius = 40;
		this.getValidLocation();

		this.image = document.getElementById("egg");
		this.spriteWidth = 110;
		this.spriteHeight = 135;

		this.width = this.spriteWidth;
		this.height = this.spriteHeight;
	}
	draw(context)
	{
		const	spriteX = this.collisionX - this.width * 0.5;
		const	spriteY = this.collisionY - this.height * 0.5 - 30;

		context.drawImage(this.image, spriteX, spriteY);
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
	getValidLocation()
	{
		const	minX = this.collisionRadius * 2;
		const	maxX = this.game.width - this.collisionRadius * 2;

		this.collisionX = minX + Math.random() * (maxX - minX);

		const	minY = this.collisionRadius * 2 + this.game.topBound;
		const	maxY = this.game.height - this.collisionRadius * 2;

		this.collisionY = minY + Math.random() * (maxY - minY);
	}
}