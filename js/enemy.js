class Enemy
{
	constructor(game)
	{
		this.game = game;
		this.collisionRadius = 30;

		this.getValidLocation();
		this.image = document.getElementById("toad");
		this.spriteWidth = 140;
		this.spriteHeight = 260;

		this.width = this.spriteWidth;
		this.height = this.spriteHeight;

		this.speed = Math.random() * 100 + 100;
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
	update(deltaTime)
	{
		this.collisionX -= this.speed * deltaTime;
		if (this.collisionX + this.width * 0.5 < 0)
			this.getValidLocation();
	}
	getValidLocation()
	{
		const	minX = this.game.width + this.collisionRadius;
		const	maxX =this.game.width + this.collisionRadius + Math.random() * this.game.width;

		this.collisionX = minX + Math.random() * (maxX - minX);

		const	minY = this.collisionRadius + this.game.topBound;
		const	maxY = this.game.height - this.collisionRadius;

		this.collisionY = minY + Math.random() * (maxY - minY);
	}
}