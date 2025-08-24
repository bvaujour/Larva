class Player
{
	constructor(game)
	{
		this.game = game;
		this.collisionX = game.width * 0.5;
		this.collisionY = game.height * 0.5;
		this.collisionRadius = 30;
		this.speed = 150;
		this.image = document.getElementById('bull');
		this.spriteWidth = 255;
		this.spriteHeight = 256;
		this.width = this.spriteWidth;
		this.height = this.spriteHeight;
		this.frameX = 0;
		this.frameY = 0;
	}

	draw(context)
	{
		const	spriteX = this.collisionX - this.width / 2;
		const	spriteY = this.collisionY - this.height / 2 - 50;

		context.drawImage(this.image, this.frameX * this.spriteWidth, this.frameY * this.spriteHeight, this.spriteWidth, this.spriteHeight, spriteX, spriteY, this.width, this.height);
		if (this.game.debug)
		{
			context.beginPath();
			context.arc(this.collisionX, this.collisionY, this.collisionRadius, 0, Math.PI * 2);
			context.globalAlpha = 0.5;
			context.fill();
			context.globalAlpha = 1;
			context.stroke();
			context.beginPath();
			context.moveTo(this.collisionX, this.collisionY);
			context.lineTo(this.game.mouse.x, this.game.mouse.y);
			context.stroke();
		}
	}

	update(deltaTime)
	{
		if (this.collisionX === this.game.mouse.x && this.collisionY === this.game.mouse.y)
			return ;

		const	dx = this.game.mouse.x - this.collisionX;
		const	dy = this.game.mouse.y - this.collisionY;

		this.move(dx, dy, deltaTime);
		this.rotate(dx, dy);
	}

	move(dx, dy, deltaTime)
	{
		const	distance = Math.hypot(dx, dy);

		if (distance >= this.speed * deltaTime)
		{
			const	dirX = dx / distance;
			const	dirY = dy / distance;
			this.collisionX += dirX * this.speed * deltaTime;
			this.collisionY += dirY * this.speed * deltaTime;
		}
		else
		{
			this.collisionX = this.game.mouse.x;
			this.collisionY = this.game.mouse.y;
		}

		if (this.collisionX < this.collisionRadius)
			this.collisionX = this.collisionRadius;
		else if (this.collisionX > this.game.width - this.collisionRadius)
			this.collisionX = this.game.width - this.collisionRadius;
	
		if (this.collisionY < this.game.topBound + this.collisionRadius)
			this.collisionY = this.game.topBound + this.collisionRadius;
		else if (this.collisionY > this.game.height - this.collisionRadius)
			this.collisionY = this.game.height - this.collisionRadius;
	}

	rotate(dx, dy)
	{
		const	angle = Math.atan2(dy, dx);

		if (angle < -1.96) this.frameY = 7;
		else if (angle < -1.17) this.frameY = 0;
		else if (angle < -0.39) this.frameY = 1;
		else if (angle < 0.39) this.frameY = 2;
		else if (angle < 1.17) this.frameY = 3;
		else if (angle < 1.96) this.frameY = 4;
		else if (angle < 2.74) this.frameY = 5;
		else if (angle < -2.74 || angle > 2.74) this.frameY = 6;
	}
}