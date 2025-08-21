commands
-# Create new NX workspace
npx create-nx-workspace@latest my-federation-workspace --preset=angular-monorepo --appName=host-app --style=scss --routing=true --packageManager=npm

cd my-federation-workspace

-npm install @angular-architects/native-federation @angular-architects/module-federation

-nx generate @nx/angular:application host-app --routing=true --style=scss

-nx generate @nx/angular:application remote-app --routing=true --style=scss

-nx generate @angular-architects/native-federation:init host-app --port=4200 --type=host
-nx generate @angular-architects/native-federation:init remote-app --port=4201 --type=remote