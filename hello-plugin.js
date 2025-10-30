/**
 * Draw.io 简单测试插件
 * 功能：在工具栏添加一个按钮，点击后显示 "Hello Draw.io Plugin!"
 */
Draw.loadPlugin(function(ui) {
    // 在菜单栏添加一个新菜单项
    mxResources.parse('helloPlugin=Hello Plugin');

    // 创建一个新的 action
    ui.actions.addAction('helloPlugin', function() {
        // 显示对话框
        ui.showDialog(
            new mxWindow(
                'Hello Plugin',
                mxUtils.createDiv('Hello Draw.io Plugin! 🎉\n\n这是您的第一个 draw.io 插件！'),
                300,
                200,
                100,
                100,
                true,
                true
            ).div,
            300,
            200,
            true,
            false
        );

        // 也可以简单地显示一个警告框
        // mxUtils.alert('Hello Draw.io Plugin! 这是您的第一个插件！');
    });

    // 在工具栏添加一个按钮
    ui.toolbar.addSeparator();
    var button = ui.toolbar.addItem('', 'helloPlugin');
    button.style.backgroundImage = 'url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAgMkg0Yy0xLjEgMC0yIC45LTIgMnYxOGwyLTJoMTZjMS4xIDAgMi0uOSAyLTJWNGMwLTEuMS0uOS0yLTItMnptLTMgMTJINy41M2wxLjU5IDEuNTlMMiA5bDEuNDEtMS40MUw3LjUzIDExSDIwVjZ6Ii8+PC9zdmc+)';
    button.style.backgroundSize = '24px 24px';
    button.style.backgroundPosition = 'center';
    button.style.backgroundRepeat = 'no-repeat';

    // 在 Help 菜单中添加一个菜单项
    ui.menus.get('help').addSeparator();
    ui.menus.get('help').addItem('helloPlugin', null, null, ui);

    console.log('Hello Plugin 已成功加载！');
});
