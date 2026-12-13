<!-- Created by Codex (GPT-6). -->

# Instructions for `dragon-rider`

DragonRider is a Maven multi-module Java 8 project for feature toggles, typed properties, and audit events. The root `pom.xml` defines the reactor and shared build settings. `.java-version` records 1.8.0.162.

- Start with `dragon-rider-core` for shared contracts and `dragon-rider-test` for reusable store tests. Backend adapters live in `dragon-rider-store-*` modules. The web console, API, and Jersey integration have separate modules.
- From this directory use `mvn -pl <module-directory> -am test` for a reactor module and `mvn -pl <module-directory> -am verify` for integration tests. Check the module POM for service prerequisites and reactor membership before running. Run `mvn test` for the reactor unit suite.
- Treat `AGENTS.md` files as contributor guidance. If changing resource packaging or static serving, check whether these files under resource roots are copied into artifacts or exposed by the console.

Local files include `.java-version`, `pom.xml`.
