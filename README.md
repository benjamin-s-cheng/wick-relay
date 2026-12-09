# wick-relay

A Nest relay for shop messages, and a Rust scorer that reads the same fixture of drafts. Nest decides what the desk may say. Rust checks that the saved drafts still contain the required line and avoid the banned one.

```
npm test
npm run start:dev
```

```
cargo test --manifest-path scorer/Cargo.toml
cargo run --manifest-path scorer/Cargo.toml
```

`npm test` needs Node 22 or newer. The shift-key row fails on purpose in both languages.

## Framework modules

Nest modules live in `src/desk`. Each resource has a module, controller, in-memory service, and a policy that refuses refund promises and secrets. `DeskModule` is imported by the app module and seeds the stores on boot.
