import { defineMessages } from "react-intl";

export const errorMessageCatalog = defineMessages({
  PROJECT_NOT_FOUND: {
    id: "error.PROJECT_NOT_FOUND",
    defaultMessage: "Project not found: {project}",
  },
  ISSUE_NOT_FOUND: {
    id: "error.ISSUE_NOT_FOUND",
    defaultMessage: "Issue not found.",
  },
  ISSUE_MULTI_MATCHED: {
    id: "error.ISSUE_MULTI_MATCHED",
    defaultMessage: "Issue multi matched.",
  },
  ATTACH_ARGS_INVALID: {
    id: "error.ATTACH_ARGS_INVALID",
    defaultMessage: "Attach args invalid.",
  },
  ATTACH_CONTENT_EMPTY: {
    id: "error.ATTACH_CONTENT_EMPTY",
    defaultMessage: "Attach content empty.",
  },
  ATTACH_FILE_NOT_FOUND: {
    id: "error.ATTACH_FILE_NOT_FOUND",
    defaultMessage: "Attach file not found.",
  },
  ATTACH_FILE_PATH_NOT_FILE: {
    id: "error.ATTACH_FILE_PATH_NOT_FILE",
    defaultMessage: "Attach file path not file.",
  },
  ISSUE_MD_MISSING: {
    id: "error.ISSUE_MD_MISSING",
    defaultMessage: "Issue md missing.",
  },
  TAG_ARGS_INVALID: {
    id: "error.TAG_ARGS_INVALID",
    defaultMessage: "Tag args invalid.",
  },
  UNTAG_ARGS_INVALID: {
    id: "error.UNTAG_ARGS_INVALID",
    defaultMessage: "Untag args invalid.",
  },
  COMMENT_ARGS_INVALID: {
    id: "error.COMMENT_ARGS_INVALID",
    defaultMessage: "Comment args invalid.",
  },
  COMMENT_AUTHOR_NOT_FOUND: {
    id: "error.COMMENT_AUTHOR_NOT_FOUND",
    defaultMessage: "Comment author not found.",
  },
  COMMENT_CONTENT_REQUIRED: {
    id: "error.COMMENT_CONTENT_REQUIRED",
    defaultMessage: "Comment content required.",
  },
  COMMENT_CONTENT_EMPTY: {
    id: "error.COMMENT_CONTENT_EMPTY",
    defaultMessage: "Comment content empty.",
  },
  APPEND_ARGS_INVALID: {
    id: "error.APPEND_ARGS_INVALID",
    defaultMessage: "Append args invalid.",
  },
  APPEND_CONTENT_EMPTY: {
    id: "error.APPEND_CONTENT_EMPTY",
    defaultMessage: "Append content empty.",
  },
  APPEND_FILE_NOT_FOUND: {
    id: "error.APPEND_FILE_NOT_FOUND",
    defaultMessage: "Append file not found.",
  },
  APPEND_PATH_NOT_FILE: {
    id: "error.APPEND_PATH_NOT_FILE",
    defaultMessage: "Append path not file.",
  },
  APPEND_FILE_BINARY: {
    id: "error.APPEND_FILE_BINARY",
    defaultMessage: "Append file binary.",
  },
  APPEND_ENV_VAR_MISSING: {
    id: "error.APPEND_ENV_VAR_MISSING",
    defaultMessage: "Append env var missing.",
  },
  PREPEND_ARGS_INVALID: {
    id: "error.PREPEND_ARGS_INVALID",
    defaultMessage: "Prepend args invalid.",
  },
  PREPEND_CONTENT_EMPTY: {
    id: "error.PREPEND_CONTENT_EMPTY",
    defaultMessage: "Prepend content empty.",
  },
  PREPEND_FILE_NOT_FOUND: {
    id: "error.PREPEND_FILE_NOT_FOUND",
    defaultMessage: "Prepend file not found.",
  },
  PREPEND_PATH_NOT_FILE: {
    id: "error.PREPEND_PATH_NOT_FILE",
    defaultMessage: "Prepend path not file.",
  },
  PREPEND_FILE_BINARY: {
    id: "error.PREPEND_FILE_BINARY",
    defaultMessage: "Prepend file binary.",
  },
  PREPEND_ENV_VAR_MISSING: {
    id: "error.PREPEND_ENV_VAR_MISSING",
    defaultMessage: "Prepend env var missing.",
  },
  LINK_TYPE_UNKNOWN: {
    id: "error.LINK_TYPE_UNKNOWN",
    defaultMessage: "Link type unknown.",
  },
  LINK_SELF_REFERENCE: {
    id: "error.LINK_SELF_REFERENCE",
    defaultMessage: "Link self reference.",
  },
  INIT_NOT_GIT_REPO: {
    id: "error.INIT_NOT_GIT_REPO",
    defaultMessage: "Init not git repo.",
  },
  INIT_GIT_NOT_DIRECTORY: {
    id: "error.INIT_GIT_NOT_DIRECTORY",
    defaultMessage: "Init git not directory.",
  },
  INIT_TEMPLATE_MISSING: {
    id: "error.INIT_TEMPLATE_MISSING",
    defaultMessage: "Init template missing.",
  },
  INIT_CONFIG_EXISTS: {
    id: "error.INIT_CONFIG_EXISTS",
    defaultMessage: "Init config exists.",
  },
  EDIT_ISSUE_MULTIPLE_MATCHES: {
    id: "error.EDIT_ISSUE_MULTIPLE_MATCHES",
    defaultMessage: "Edit issue multiple matches.",
  },
  EDIT_ISSUE_NO_ISSUE_FILE: {
    id: "error.EDIT_ISSUE_NO_ISSUE_FILE",
    defaultMessage: "Edit issue no issue file.",
  },
  SET_ISSUE_INVALID_PROPERTY: {
    id: "error.SET_ISSUE_INVALID_PROPERTY",
    defaultMessage: "Set issue invalid property.",
  },
  GET_ISSUE_PROPERTY_NOT_FOUND: {
    id: "error.GET_ISSUE_PROPERTY_NOT_FOUND",
    defaultMessage: "Get issue property not found.",
  },
  SET_CONFIG_INVALID_PROPERTY: {
    id: "error.SET_CONFIG_INVALID_PROPERTY",
    defaultMessage: "Set config invalid property.",
  },
  GET_CONFIG_INVALID_PROPERTY: {
    id: "error.GET_CONFIG_INVALID_PROPERTY",
    defaultMessage: "Get config invalid property.",
  },
  GET_CONFIG_PROPERTY_NOT_FOUND: {
    id: "error.GET_CONFIG_PROPERTY_NOT_FOUND",
    defaultMessage: "Get config property not found.",
  },
  LOCATE_ISSUE_MULTIPLE_MATCHES: {
    id: "error.LOCATE_ISSUE_MULTIPLE_MATCHES",
    defaultMessage: "Locate issue multiple matches.",
  },
  LOCATE_ISSUE_NO_ISSUE_FILE: {
    id: "error.LOCATE_ISSUE_NO_ISSUE_FILE",
    defaultMessage: "Locate issue no issue file.",
  },
  MUD_CONFIG_NOT_FOUND: {
    id: "error.MUD_CONFIG_NOT_FOUND",
    defaultMessage: "Config not found: {path}",
  },
  EDIT_CONFIG_NO_REPO_CONFIG: {
    id: "error.EDIT_CONFIG_NO_REPO_CONFIG",
    defaultMessage: "Edit config no repo config.",
  },
  EDITOR_NOT_FOUND: {
    id: "error.EDITOR_NOT_FOUND",
    defaultMessage: "Editor not found.",
  },
  OPEN_MDS_PATH_REQUIRED: {
    id: "error.OPEN_MDS_PATH_REQUIRED",
    defaultMessage: "Open mds path required.",
  },
  OPEN_MDS_PATH_NOT_FOUND: {
    id: "error.OPEN_MDS_PATH_NOT_FOUND",
    defaultMessage: "Open mds path not found.",
  },
  OPEN_MDS_NOT_FILE_OR_DIR: {
    id: "error.OPEN_MDS_NOT_FILE_OR_DIR",
    defaultMessage: "Open mds not file or dir.",
  },
  SET_FILE_BINARY: {
    id: "error.SET_FILE_BINARY",
    defaultMessage: "Set file binary.",
  },
  CREATE_CONTAINER_FOLDER_NOT_FOUND: {
    id: "error.CREATE_CONTAINER_FOLDER_NOT_FOUND",
    defaultMessage: "Create container folder not found.",
  },
  CREATE_CONTAINER_FOLDER_NOT_A_FILE: {
    id: "error.CREATE_CONTAINER_FOLDER_NOT_A_FILE",
    defaultMessage: "Create container folder not a file.",
  },
  CREATE_CONTAINER_FOLDER_ALREADY_EXISTS: {
    id: "error.CREATE_CONTAINER_FOLDER_ALREADY_EXISTS",
    defaultMessage: "Create container folder already exists.",
  },
  CREATE_ISSUE_FILE_NOT_FOUND: {
    id: "error.CREATE_ISSUE_FILE_NOT_FOUND",
    defaultMessage: "Create issue file not found.",
  },
  CREATE_ISSUE_PATH_NOT_FILE: {
    id: "error.CREATE_ISSUE_PATH_NOT_FILE",
    defaultMessage: "Create issue path not file.",
  },
  CREATE_ISSUE_FILE_BINARY: {
    id: "error.CREATE_ISSUE_FILE_BINARY",
    defaultMessage: "Create issue file binary.",
  },
  CREATE_ISSUE_CONTENT_EMPTY: {
    id: "error.CREATE_ISSUE_CONTENT_EMPTY",
    defaultMessage: "Create issue content empty.",
  },
  CREATE_ISSUE_ENV_VAR_MISSING: {
    id: "error.CREATE_ISSUE_ENV_VAR_MISSING",
    defaultMessage: "Create issue env var missing.",
  },
  RENAME_ISSUE_INVALID_NEW_FOLDER: {
    id: "error.RENAME_ISSUE_INVALID_NEW_FOLDER",
    defaultMessage: "Rename issue invalid new folder.",
  },
  RENAME_ISSUE_INVALID_TITLE: {
    id: "error.RENAME_ISSUE_INVALID_TITLE",
    defaultMessage: "Rename issue invalid title.",
  },
  RENAME_ISSUE_TARGET_EXISTS: {
    id: "error.RENAME_ISSUE_TARGET_EXISTS",
    defaultMessage: "Rename issue target exists.",
  },
  RENAME_ISSUE_NOT_FOUND: {
    id: "error.RENAME_ISSUE_NOT_FOUND",
    defaultMessage: "Rename issue not found.",
  },
  CHANGE_ISSUE_ID_INVALID: {
    id: "error.CHANGE_ISSUE_ID_INVALID",
    defaultMessage: "Change issue id invalid.",
  },
  CHANGE_ISSUE_ID_UNCHANGED: {
    id: "error.CHANGE_ISSUE_ID_UNCHANGED",
    defaultMessage: "Change issue id unchanged.",
  },
  CHANGE_ISSUE_ID_INVALID_NEW_FOLDER: {
    id: "error.CHANGE_ISSUE_ID_INVALID_NEW_FOLDER",
    defaultMessage: "Change issue id invalid new folder.",
  },
  CHANGE_ISSUE_ID_TARGET_EXISTS: {
    id: "error.CHANGE_ISSUE_ID_TARGET_EXISTS",
    defaultMessage: "Change issue id target exists.",
  },
  REMOVE_ISSUE_FOLDER_NOT_EMPTY: {
    id: "error.REMOVE_ISSUE_FOLDER_NOT_EMPTY",
    defaultMessage: "Remove issue folder not empty.",
  },
  ARCHIVE_TARGET_EXISTS: {
    id: "error.ARCHIVE_TARGET_EXISTS",
    defaultMessage: "Archive target exists.",
  },
  ISSUE_MERGE_TOO_FEW: {
    id: "error.ISSUE_MERGE_TOO_FEW",
    defaultMessage: "Issue merge too few.",
  },
  ISSUE_MERGE_DUPLICATE: {
    id: "error.ISSUE_MERGE_DUPLICATE",
    defaultMessage: "Issue merge duplicate.",
  },
  REGISTRY_KEY_NOT_FOUND: {
    id: "error.REGISTRY_KEY_NOT_FOUND",
    defaultMessage: "Registry key not found: {key}",
  },
  UNEXCEPTED_EXCEPTION: {
    id: "error.UNEXCEPTED_EXCEPTION",
    defaultMessage: "Unexpected exception caught: {errorMessage}",
  },
  DOT_GIT_NOT_FOUND: {
    id: "error.DOT_GIT_NOT_FOUND",
    defaultMessage: "Dot git not found.",
  },
  GIT_BINARY_NOT_FOUND: {
    id: "error.GIT_BINARY_NOT_FOUND",
    defaultMessage: "Git binary not found.",
  },
  WORKTREE_PATH_ALREADY_EXISTS: {
    id: "error.WORKTREE_PATH_ALREADY_EXISTS",
    defaultMessage: "Worktree path already exists.",
  },
  WORKTREE_REMOVE_FORCE_REQUIRED: {
    id: "error.WORKTREE_REMOVE_FORCE_REQUIRED",
    defaultMessage: "Worktree remove force required.",
  },
  WORKTREE_GIT_FORCE_REQUIRED: {
    id: "error.WORKTREE_GIT_FORCE_REQUIRED",
    defaultMessage: "Worktree git force required.",
  },
  FRONT_MATTER_PARSING_ERROR: {
    id: "error.FRONT_MATTER_PARSING_ERROR",
    defaultMessage: "Failed to parse front matter in {path}.",
  },
  TMUX_NOT_FOUND: {
    id: "error.TMUX_NOT_FOUND",
    defaultMessage: "Tmux not found.",
  },
  TMUX_EXIT_NONZERO: {
    id: "error.TMUX_EXIT_NONZERO",
    defaultMessage: "Tmux exit nonzero.",
  },
  WORKTREE_GRAPH_NO_ISSUE_WORKTREES: {
    id: "error.WORKTREE_GRAPH_NO_ISSUE_WORKTREES",
    defaultMessage: "Worktree graph no issue worktrees.",
  },
  WORKTREE_GRAPH_NO_MERGE_BASE: {
    id: "error.WORKTREE_GRAPH_NO_MERGE_BASE",
    defaultMessage: "Worktree graph no merge base.",
  },
  WORKTREE_GRAPH_SUBGRAPH_NOT_CONNECTED: {
    id: "error.WORKTREE_GRAPH_SUBGRAPH_NOT_CONNECTED",
    defaultMessage: "Worktree graph subgraph not connected.",
  },
  SCRIPT_SELECT_ISSUE_CANCELLED: {
    id: "error.SCRIPT_SELECT_ISSUE_CANCELLED",
    defaultMessage: "Script select issue cancelled.",
  },
  SCRIPT_SELECT_ITEM_CANCELLED: {
    id: "error.SCRIPT_SELECT_ITEM_CANCELLED",
    defaultMessage: "Script select item cancelled.",
  },
  SCRIPT_VAR_INVALID_NAME: {
    id: "error.SCRIPT_VAR_INVALID_NAME",
    defaultMessage: "Script var invalid name.",
  },
  SCRIPT_VAR_NOT_FOUND: {
    id: "error.SCRIPT_VAR_NOT_FOUND",
    defaultMessage: "Script var not found.",
  },
  SCRIPT_VAR_VALUE_REQUIRED: {
    id: "error.SCRIPT_VAR_VALUE_REQUIRED",
    defaultMessage: "Script var value required.",
  },
  SCRIPT_VAR_CLEAR_WITH_VALUE: {
    id: "error.SCRIPT_VAR_CLEAR_WITH_VALUE",
    defaultMessage: "Script var clear with value.",
  },
  COMMAND_INVALID_ARG: {
    id: "error.COMMAND_INVALID_ARG",
    defaultMessage: 'Invalid argument "{argument}": {value}',
  },
  CURRENT_ISSUE_REQUIRES_WORKTREE: {
    id: "error.CURRENT_ISSUE_REQUIRES_WORKTREE",
    defaultMessage: "Current issue requires worktree.",
  },
  SEARCH_QUERY_FIELD_VALUE_QUOTE_SLASH: {
    id: "error.SEARCH_QUERY_FIELD_VALUE_QUOTE_SLASH",
    defaultMessage:
      'Invalid search query for field "{field}": unquoted values containing "/" are parsed as regex or cannot be read as a path. Quote the value, e.g. {field}:"{escapedValue}".',
  },
  SEARCH_QUERY_SYNTAX: {
    id: "error.SEARCH_QUERY_SYNTAX",
    defaultMessage:
      "Invalid search query at line {line}, column {column}: {parserMessage}",
  },
  SEARCH_QUERY_AMBIGUOUS: {
    id: "error.SEARCH_QUERY_AMBIGUOUS",
    defaultMessage:
      "Invalid search query: ambiguous syntax. Add quotes around values that contain spaces or special characters.",
  },
  SEARCH_QUERY_UNPARSEABLE: {
    id: "error.SEARCH_QUERY_UNPARSEABLE",
    defaultMessage:
      "Invalid search query: could not parse the query string. Check field filters (field:value), quoting, and operators (AND, OR, NOT).",
  },
  SEARCH_QUERY_INVALID: {
    id: "error.SEARCH_QUERY_INVALID",
    defaultMessage: "Invalid search query.",
  },
} as const);

export type ErrorMessageCatalogCode = keyof typeof errorMessageCatalog;
