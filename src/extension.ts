// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	console.log('Congratulations, your extension "HelloWorld" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const commandConfigure = 'cmakebuild.configure';
	const commandBuild = 'cmakebuild.build';
	const commandRestart = 'cmakebuild.restart';
	// Handler to configure
	const commandConfigureHandler = () => {
		vscode.window.showInformationMessage('Configuring...');
		const terminal = vscode.window.createTerminal("CMake");
		terminal.show();
		terminal.sendText('cmake -B build', true);
		terminal.sendText('pause', true);
	};
	// Handler to Build
	const commandBuildHandler = () => {
		vscode.window.showInformationMessage('Building...');
		const terminal = vscode.window.createTerminal('CMake');
		terminal.show();
		terminal.sendText('cmake --build build --config RelWithDebInfo', true);
		terminal.sendText('pause', true);
	};
	// Handler to restart
	const commandRestartHandler = () => {
		vscode.window.showInformationMessage('Restarting...');
		deactivate();
		for (const sub of context.subscriptions) {
			try {
				sub.dispose();
			} catch (e) {
				console.error(e);
			}
		}
		activate(context);
	};

	// Register the commands
	context.subscriptions.push(vscode.commands.registerCommand(commandConfigure, commandConfigureHandler));
	context.subscriptions.push(vscode.commands.registerCommand(commandBuild, commandBuildHandler));
	context.subscriptions.push(vscode.commands.registerCommand(commandRestart, commandRestartHandler));
}

// This method is called when your extension is deactivated
export function deactivate() {}
