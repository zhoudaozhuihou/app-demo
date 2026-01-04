import React from 'react';
import {AppRegistry} from 'react-native';
import {createRoot} from 'react-dom/client';
import App from '../../App';
import {name as appName} from '../../app.json';

const Root = () => <App />;

AppRegistry.registerComponent(appName, () => Root);

const rootTag = document.getElementById('root');
if (!rootTag) {
  throw new Error('Root element #root not found');
}

const root = createRoot(rootTag);

AppRegistry.runApplication(appName, {
  rootTag
});

root.render(<Root />);
