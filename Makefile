init:
	npm install
	npm run build
	make docker-build
	make docker-run

docker-build:
	docker build -t fitmewise-dashboard .

docker-run:
	docker run -p 3000:3000 fitmewise-dashboard