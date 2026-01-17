interface CursorEditorDebugOptions {
    enabled: boolean;
    includeTimestamp: boolean;
}

interface CursorEditorOptions {
    name: string;
    version: string;
    debug?: CursorEditorDebugOptions;
}

class CursorEditor {
    public name: string;
    public version: string;
    private debug: CursorEditorDebugOptions;

    constructor(options: CursorEditorOptions) {
        this.name = options.name;
        this.version = options.version;
        this.debug = options.debug || {
            enabled: false,
            includeTimestamp: false,
        };
    }

    public updateDebugOptions = (options: CursorEditorDebugOptions): void => {
        this.debug = options;
    };

    private formatMessage = (message: string): string => {
        if (!this.debug.includeTimestamp) {
            return message;
        }
        return `${new Date().toISOString()} ${message}`;
    };

    private debugLog = (message: string): void => {
        if (!this.debug.enabled) {
            return;
        }
        console.log(this.formatMessage(message));
    };

    public openFile = (path: string): void => {
        this.debugLog(`Open file: ${path}`);
    };

    public saveFile = (path: string): void => {
        this.debugLog(`Save file: ${path}`);
    };
}

const editor = new CursorEditor({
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
