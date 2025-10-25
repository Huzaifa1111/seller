docker build --no-cache -t naxi-dashboard .

docker rm -f naxi-dashboard-container

docker run -d -p 3001:3001 --rm --name naxi-dashboard-container naxi-dashboard