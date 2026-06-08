/**
 * @name NoSoloTimeout
 * @description Prevents Discord from kicking you after being alone for 3 minutes in a call.
 * @version 0.1.0
 * @author EepyDevLukas
 * @source https://github.com/lukaseepydev/NoSoloTimeout/blob/main/NoSoloTimeout.plugin.js
 * @website https://eepylukas.neocities.org/
 */

module.exports = class NoSoloTimeout {
    start() {
        const m = BdApi.Webpack.getModule(m =>
            m?.actions?.VOICE_STATE_UPDATES &&
            m?.actions?.CONNECTION_CLOSED &&
            m?.actions?.EMBEDDED_ACTIVITY_CLOSE
        );

        if (!m) {
            BdApi.UI.showToast("NoSoloTimeout: Could not find timeout module!", { type: "error" });
            return;
        }

        BdApi.Patcher.instead("NoSoloTimeout", m.idleTimeout, "start", () => {});
        
        BdApi.UI.showToast("NoSoloTimeout enabled!", { type: "success" });
    }

    stop() {
        BdApi.Patcher.unpatchAll("NoSoloTimeout")
        BdApi.UI.showToast("NoSoloTimeout disabled", { type: "info" });
    }
};