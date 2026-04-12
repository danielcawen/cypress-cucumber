# cypress-cucumber
cypress + cucumber

## Run tests with the UI
```bash
npx cypress open
```

## Run tests in interactive mode + specific viewport
```bash
npx cypress open --config viewportWidth=765,viewportHeight=400
```

## Run tests in headless mode
```bash
npx cypress run --config viewportWidth=765,viewportHeight=400
```

## Run a different env file
```bash
ENV_FILE=.env.prod npx cypress open
```