import * as vscode from 'vscode';
import * as RPC from 'discord-rpc';

const clientId = '1461042984350122159';
const rpc = new RPC.Client({ transport: 'ipc' });

const PHRASE = 'Working on ';

let rpcReady = false;

export function activate() {
    console.log('EXTENSION ACTIVATED');
    vscode.window.showInformationMessage('EXTENSION ACTIVATED');

    rpc.login({ clientId }).catch(console.error);

    rpc.on('ready', () => {
        rpcReady = true;
        updateActivity();
    });

    vscode.window.onDidChangeActiveTextEditor(() => {
        if (rpcReady) updateActivity();
    });
}

function updateActivity() {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;

    const fileName =
        editor.document.fileName.split(/[\\/]/).pop() || 'Untitled';
    const filetype = editor.document.languageId;

rpc.setActivity({
    state: `Editing on ${fileName} `,
    details: ` ${filetype} `,
    

    largeImageKey: 'bunny-img',
    largeImageText: 'Visual Studio Code',

    smallImageKey: 'vs-logo',
    smallImageText: 'VS Code',

    startTimestamp: Date.now(),
}).catch(console.error);

}

export function deactivate() {
    console.log('EXTENSION DEACTIVATED');

    if (rpcReady) {
        rpc.clearActivity().catch(console.error);
        rpc.destroy().catch(console.error);
    }
}
