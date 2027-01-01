//services

//sample

// pub fn read_directory_tree(raw_path: &str) -> Result<Vec<TreeNode>, String> {
//     let path = resolve_user_path(raw_path)?;
//     if !path.is_dir() {
//         return Err(format!("not a directory: {}", path.display()));
//     }
//     Ok(read_tree(&path))
// }