import type {basicPage} from '@sierra-95/svelte-scaffold';

const components = '/core/components';
const features = '/core/features';

const file_picker = '/modules/file-picker';
const layout = '/modules/layout';

export const routes = {

  overview: {
    path: '/',
  } as basicPage,

  installation: {
    path: '/installation',
    ids: {
      installing: 'installing',
      scaffold_icons: 'scaffold-icons',
    }
  } as basicPage,

  key_files : {
    path : '/key-files',
    ids: {
      global_css : 'global-css',
      sections_file : 'sections_file',
      routes_file : 'routes_file',
    },
  } as basicPage,

  core: {

    // COMPONENTS
    components: {
      base: components,
      children: {

        buttons: {
          path : components + '/buttons',
          ids: {
            basic_button: 'basic-button',
            custom_button: 'custom-button',
            hamburger_button: 'hamburger-button',
            theme_button: 'theme-button',
            whatsapp_button: 'whatsapp-button',
          }
        } as basicPage,

        inputs: {
          path : components + '/inputs',
          ids: {
            input: 'input',
            select_input: 'select-input',
            textarea_input: 'textarea-input',
            search_bar_input: 'search-bar-input',
            checkbox: 'checkbox',
            password_strength_meter: 'password-strength-meter',
            file_input: 'file-input',
            ist_api: 'ist-api',
          }
        } as basicPage,

        menus: {
          path : components + '/menus',
          ids: {
            dropdown_menu: 'dropdown-menu',
            user_menu: 'user-menu',
            tabs_menu: 'tabs-menu',
            content_switcher: 'content-switcher',
            hamburger_menu: 'hamburger-menu',
          }
        } as basicPage,
        
        modal: {
          path : components + '/modal',
          ids: {
            getting_started: 'getting-started',
            default_usage: 'default-usage',
            render_content: 'render-content',
            modal_api: 'modal-api',
          }
        } as basicPage,
        
        progress: {
          path : components + '/progress',
          ids: {
            circular_progress: 'circular-progress',
            linear_progress: 'linear-progress',
            custom_progress: 'custom-progress',
          }
        } as basicPage,

        table: {
          path : components + '/table',
          ids: {
            getting_started: 'getting-started',
            advanced_example: 'advanced-example',
            table_api: 'table-api',
          }
        } as basicPage,
      },
    },

    // FEATURES
    features: {
      base: features,
      children: {
        toast_manager: {
          path : features + '/toast-manager',
          ids: {
            overview: 'overview',
            usage: 'usage',
            api: 'api',
          }
        } as basicPage,
      },
    },

    // UTILITIES
    utilities: {
      path: '/core/utilities',
      ids: {
        avatar: 'avatar',
        carousel: 'carousel',
        color_picker: 'color-picker',
        dividers: 'dividers',
        timezones: 'timezones',
      },
    } as basicPage,
  },

  modules: {

    // EDITOR
    editor: {
      path: '/modules/editor',
      ids: {
        getting_started: 'getting-started',
        saving_content: 'saving-content',
        viewing_content: 'viewing-content',
        inserting_images: 'inserting-images',
        supported_styles: 'supported-styles',
        editor_api: 'editor-api',
      }
    } as basicPage,

    // FILE PICKER
    file_picker: {
      base: file_picker,
      children: {
        getting_started: {
          path: file_picker + '/getting-started',
          ids: {
            getting_started : 'getting-started',
          }
        } as basicPage,
        
        backend: {
          path: file_picker + '/backend-integration',
          ids: {
            upload_example: 'upload-example',
            downloading_example: 'downloading-example',
          }
        } as basicPage,

        usage: {
          path: file_picker + '/usage',
          ids: {
            manage_mode: 'manage-mode',
            storage : 'storage',
          }
        } as basicPage,
      },
    },

    // LAYOUT
    layout: {
      base: layout,
      children: {
        getting_started: {
          path : layout + '/getting-started',
          ids: {
            defination: 'definition',
            importing: 'importing',
          }
        } as basicPage,

        features: {
          base : layout + '/features',
          children:  {
            structure: {
              path : layout + '/features/structure',
              ids: {
                header_options: 'header-options',
                tree_menu: 'tree-menu',
              }
            } as basicPage,
            global: {
              path : layout + '/features/global',
              ids: {
                theme: 'theme',
                toc: 'toc',
                global_search: 'global-search',
                navigator: 'navigator',
                access_control: 'access-control',
              }
            } as basicPage,
          }
        },
      },
    },
  },

  // STORES
  stores: {
    path: '/stores',
    ids: {
      device_width: 'device-width',
      isLoading: 'is-loading',
      theme_store: 'theme-store',
      file_input_store: 'file-input-store',
      file_picker_store: 'file-picker-store',
      editor_store: 'editor-store',
      layout_store: 'layout-store',
      modal_store: 'modal-store',
    }
  } as basicPage,

  // UTILS
  utils: {
    path: '/utils',
    ids: {
      isValidEmail: 'is-valid-email',
      isValidUrl: 'is-valid-url',
      handleRedirect: 'handle-redirect',
      buttonRipple: 'button-ripple',
      slidingHighlight: 'sliding-highlight',
    }
  } as basicPage,
};