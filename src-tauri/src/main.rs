#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    your_app_lib::run()  // match [lib] name in Cargo.toml
}