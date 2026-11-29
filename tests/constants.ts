export const BASE_URL = 'http://host.docker.internal:8123';

export const SELECTORS = {
    HOME_ASSISTANT: 'home-assistant',
    HA_SIDEBAR: 'ha-sidebar',
    HEADER_HISTORY: 'ha-top-app-bar-fixed',
    HEADER_STORAGE_MODE: '.main-title',
    LINKS: 'ha-list-nav > slot[name="main-navigation"] ha-list-item-button',
    CLOSE_DIALOG: 'ha-icon-button[slot="headerNavigationIcon"] button[title="Close"]',
    ENTITY_CARD: 'hui-generic-entity-row',
    HA_MAP: 'ha-map',
    HU_VIEW_CONTAIER: 'hui-view-container',
    DIALOG_HISTORY_BUTTON: 'ha-icon-button[slot="headerActionItems"] button[title="History"]',
    DIALOG_HISTORY_PANEL: 'ha-more-info-history-and-logbook',
    DIALOG_GO_BACK_BUTTON: 'ha-icon-button-prev[slot="headerNavigationIcon"] ha-icon-button',
    DIALOG_CONFIG_BUTTON: 'ha-icon-button[slot="headerActionItems"] button[title="Settings"]',
    DIALOG_SETTINGS_PANEL: 'ha-more-info-settings',
    HA_MORE_INFO_DIALOG: 'ha-more-info-dialog',
    HA_DIALOG: 'ha-adaptive-dialog',
    HA_DIALOG_CONTENT: '.content',
    HA_MORE_INFO_INFO: 'ha-more-info-info',
    HA_MORE_INFO_SETTINGS: 'ha-more-info-settings'
};
