sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("zfioriplugin.controller.Main", {
      onInit: function () {
        // Controller initialization logic
      },

      onGetStarted: function () {
        var oBundle = this.getView().getModel("i18n").getResourceBundle();
        var sMessage = oBundle.getText("getStartedMessage");
        MessageToast.show(sMessage);
      }
    });
  }
);
