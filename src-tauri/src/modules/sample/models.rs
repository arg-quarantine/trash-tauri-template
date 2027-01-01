//models

//sample

// use serde::Serialize;
//
// #[derive(Debug, Serialize, Clone)]
// pub struct TreeNode {
//     pub id: String,
//     pub name: String,
//     #[serde(rename = "type")]
//     pub node_type: String,
//     #[serde(skip_serializing_if = "Option::is_none")]
//     pub children: Option<Vec<TreeNode>>,
// }