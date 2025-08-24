class Game
{
	constructor(canvas)
	{
		this.canvas = canvas;
		this.width = canvas.width;
		this.height = canvas.height;
		this.player = new Player(this);
		this.mouse = 
		{
			x: this.width * 0.5,
			y: this.height * 0.5,
			pressed: false
		};
		this.debug = true;
		this.obstacles = [];
		this.maxObstacles = 5;

		this.eggs = [];
		this.maxEggs = 10;
		this.eggInterval = 1;
		this.eggTimer = 0;

		this.enemies = [];
		this.maxEnemies = 10;

		this.allObjects = [];
		this.topBound = 200;
		this.pathSize = 70;

		this.init();
	}
	update(deltaTime)
	{
		for (const object of this.allObjects)
			object.update(deltaTime);
		for (const obstacle of this.obstacles)
		{
			this.applyForce(obstacle, this.player);
			for (const enemy of this.enemies)
				this.applyForce(obstacle, enemy);
		}
		for (const egg of this.eggs)
		{
			this.applyForce(this.player, egg);
		}
		this.eggTimer += deltaTime;
		if (this.eggTimer > this.eggInterval && this.eggs.length < this.maxEggs)
		{
			const	newEgg = new Egg(this);

			this.eggs.push(newEgg);
			this.allObjects.push(newEgg);
			this.eggTimer = 0;
		}

	}
	render(context)
	{
		if (this.debug)
		{
			context.beginPath();
			context.moveTo(0, this.topBound);
			context.lineTo(this.width, this.topBound);
			context.stroke();
		}
		this.allObjects.sort((a, b) => {return (a.collisionY - b.collisionY)});
		for (const object of this.allObjects)
			object.draw(context);
	}
	applyForce(pusher, pushed)
	{
		const	dx = pushed.collisionX - pusher.collisionX;
		const	dy = pushed.collisionY - pusher.collisionY;
		const	distance = Math.hypot(dx, dy);
		const	sumOfRadius = pushed.collisionRadius + pusher.collisionRadius;
		if (distance < sumOfRadius)
		{
			const	unit_x = dx / distance;
			const	unit_y = dy / distance;
			pushed.collisionX = pusher.collisionX + (sumOfRadius + 1) * unit_x;
			pushed.collisionY = pusher.collisionY + (sumOfRadius + 1) * unit_y;
		}
	}

	init()
	{
		let	attemps = 0;
		while (this.obstacles.length < this.maxObstacles && attemps < 500)
		{
			let		collide = false;
			const	newObstacle = new Obstacle(this);
			attemps++;

			for (const obstacle of this.obstacles)
			{
				const	dx = newObstacle.collisionX - obstacle.collisionX;
				const	dy = newObstacle.collisionY - obstacle.collisionY;
				const	distance = Math.hypot(dx, dy);
				const	sumOfRadius = newObstacle.collisionRadius + obstacle.collisionRadius;
				if (distance < sumOfRadius + this.pathSize)
				{
					collide = true;
					break ;
				}
			}
			if (!collide)
				this.obstacles.push(newObstacle);
		}
		for (let i = 0; i < this.maxEnemies; i++)
			this.enemies.push(new Enemy(this));

		this.allObjects = [this.player, ...this.eggs, ...this.obstacles, ...this.enemies];


		this.canvas.addEventListener('mousedown', (e) =>
		{
			this.mouse.x = e.offsetX;
			this.mouse.y = e.offsetY;
			this.mouse.pressed = true;
		});
		this.canvas.addEventListener('mouseup', (e) =>
		{
			this.mouse.x = e.offsetX;
			this.mouse.y = e.offsetY;
			this.mouse.pressed = false;
		});
		this.canvas.addEventListener('mousemove', (e) =>
		{
			if (this.mouse.pressed)
			{
				this.mouse.x = e.offsetX;
				this.mouse.y = e.offsetY;
			}
		});
		window.addEventListener('keydown', (e) =>
		{
			console.log(e);
			if (e.key === 'd')
				this.debug = !this.debug;
		});
	}
}