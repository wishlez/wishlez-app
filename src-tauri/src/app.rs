use crate::state;
use crate::views::{launcher, portfolio};
use tauri::Manager;

fn is_portfolio_file(path: &str) -> bool {
    std::path::Path::new(path)
        .extension()
        .is_some_and(|ext| ext.eq_ignore_ascii_case("wfolio"))
}

pub fn handle_singleton(app: &tauri::AppHandle, args: Vec<String>, cwd: String) {
    match args.into_iter().find(|arg| is_portfolio_file(arg)) {
        Some(path) => {
            let path = std::path::Path::new(&cwd)
                .join(path)
                .to_string_lossy()
                .into_owned();

            portfolio::open(app, path);
        }
        None => launcher::open(app),
    };
}

pub fn handle_runtime_events(app: &tauri::AppHandle, event: tauri::RunEvent) {
    #[cfg(target_os = "macos")]
    if let tauri::RunEvent::Reopen {
        has_visible_windows: false,
        ..
    } = &event
    {
        launcher::open(app);
    }

    #[cfg(target_os = "macos")]
    if let tauri::RunEvent::Opened { urls } = &event {
        urls
            .iter()
            .filter_map(|url| url.to_file_path().ok())
            .collect::<Vec<_>>()
            .into_iter()
            .for_each(|path| {
                if is_portfolio_file(path.to_string_lossy().as_ref()) {
                    portfolio::open(app, path.to_string_lossy().to_string());
                }
            });
    }

    if let tauri::RunEvent::ExitRequested {
        code: None, api, ..
    } = event
        && app.state::<state::ReopenLauncher>().take_request()
    {
        api.prevent_exit();
        launcher::open(app);
    }
}

pub fn setup(app: &mut tauri::App) -> Result<(), Box<dyn std::error::Error>> {
    let args = std::env::args().skip(1);
    let app = app.handle();

    match args.into_iter().find(|arg| is_portfolio_file(arg)) {
        Some(path) => portfolio::open_sync(&app, path),
        None => launcher::open_sync(&app),
    };

    Ok(())
}
