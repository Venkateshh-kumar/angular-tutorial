# AngularTutorial

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.31.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


## Interpolation:
Mainly we use this for show the text dynamically, where value assigned to any variable.
Data flow from TS to HTML. Shown syntax like: {{}}

## Property Binding
Used to assign value to the HTML element property. Value flows from TS to HTML. 
Shown syntax like: []

## Event Binding
Used to call a function/method on any event from HTML. Event flows from HTML to TS

## Counter App with Beginner and Advance version
Calling all functions separately is good.
but if you don't want seperately then use all in 1 function with conditional logic

## Set & Get
Setting value in Input and getting parallely through function & through event.target.value & through reference variable #ref

## Control FLow
These are Angular build-in control-flow syntax @if, @else, @for, @switch.
Used in HTML templates to control what gets rendered.

## Signal
Signal is a special container that stores a value and notifies Angular when that value changes.
Signal has 2 types: 1. Set() 2. Update()
1. Set(): use to set value directly
2. Update(): is used to update the signal() value based on it's current value. Whenever you call update(), Angular executes the provided callback and stores the returned value in the Signal.

## Computed
This is read-only. It automatically tracks the dependent signal. Derives a value initially.
Signal: store
Computed: calculate

## Effect
called inside a component constructor. Used as side effect.
Effect get calls on initialization of component and then on every event the dependent signal calls the effect(()=>{}) callback

## Two-way binding
Data flow from both side component to template/ template to component.
When the component value chnage, then UI updates.
similarly when UI inputs updates then component value changes.
Conceptually two-way binding combines property binding and event binding.