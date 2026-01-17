function CursorEditor(options) {
    this.name = options.name;
    this.version = options.version;
    this.debug = options.debug || {
        enabled: false,
        includeTimestamp: false,
    };
}

CursorEditor.prototype.updateDebugOptions = function (options) {
    this.debug = options;
};

CursorEditor.prototype.formatMessage = function (message) {
    if (!this.debug.includeTimestamp) {
        return message;
    }
    return new Date().toISOString() + " " + message;
};

CursorEditor.prototype.debugLog = function (message) {
    if (!this.debug.enabled) {
        return;
    }
    console.log(this.formatMessage(message));
};

CursorEditor.prototype.openFile = function (path) {
    this.debugLog("Open file: " + path);
};

CursorEditor.prototype.saveFile = function (path) {
    this.debugLog("Save file: " + path);
};

var editor = new CursorEditor({
    name: "Cursor",
    version: "1.0.0",
    debug: {
        enabled: true,
        includeTimestamp: true,
    },
});

editor.openFile("notes.md");
editor.saveFile("notes.md");
editor.updateDebugOptions({
    enabled: false,
    includeTimestamp: true,
});
editor.saveFile("notes.md");
