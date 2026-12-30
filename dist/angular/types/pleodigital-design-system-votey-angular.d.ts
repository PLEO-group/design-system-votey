/**
 * Generated bundle index. Do not edit.
 */
import * as i0 from "@angular/core";
import { ChangeDetectorRef, ElementRef, EnvironmentProviders, InjectionToken, Injector, InputSignal, InputSignalWithTransform, ModelSignal, OnDestroy, OnInit, OutputEmitterRef, PipeTransform, Signal, TemplateRef, Type, ViewContainerRef, WritableSignal } from "@angular/core";
import { Observable } from "rxjs";
import { FormControl } from "@angular/forms";
import { MenuPositionX, MenuPositionY } from "@angular/material/menu";
import { MatCheckboxChange } from "@angular/material/checkbox";
import { MatTabChangeEvent } from "@angular/material/tabs";
import { MatSelect, MatSelectChange } from "@angular/material/select";
import { MatRadioChange } from "@angular/material/radio";
import { ConnectedPosition } from "@angular/cdk/overlay";
import { DateAdapter } from "@angular/material/core";
import { MatDatepickerIntl } from "@angular/material/datepicker";
import { CdkDragDrop } from "@angular/cdk/drag-drop";
type VoteyDevice = "mobile" | "tablet" | "desktop";
type VoteyDeviceOrientation = "vertical" | "horizontal";
interface VoteyGridConfig {
  readonly desktop: number;
  readonly tablet: number;
  readonly mobile: number;
}
interface VoteyDeviceDimensions {
  width: number;
  height: number;
  mobileBreakpoint: 375;
  tabletBreakpoint: 1024;
  laptopBreakpoint: 1280;
  desktopBreakpoint: 1920;
}
export declare const VOTEY_DEFAULT_GRID_CONFIG: Readonly<VoteyGridConfig>;
export declare const VOTEY_GRID_CONFIG: InjectionToken<VoteyGridConfig>;
export declare class VoteyDeviceService implements OnDestroy {
  private readonly document;
  private readonly gridConfig;
  private readonly platformId;
  private readonly deviceTypeSubject;
  private readonly dimensionsSubject;
  private readonly initializedSubject;
  private readonly columnsAmountSubject;
  private listeningForResize;
  readonly deviceType$: Observable<VoteyDevice | null>;
  readonly deviceDimensions$: Observable<VoteyDeviceDimensions>;
  readonly initialized$: Observable<boolean>;
  readonly columnsAmount$: Observable<number>;
  columnsAmount: number;
  currentDevice: VoteyDevice | null;
  deviceOrientation: VoteyDeviceOrientation;
  isMobileDevice: boolean;
  isTabletDevice: boolean;
  isDesktopDevice: boolean;
  private readonly handleResize;
  initialize(): void;
  update(innerWidth: number, innerHeight: number): void;
  ngOnDestroy(): void;
  private detectDevice;
  private applyDocumentState;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyDeviceService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare function provideVoteyDeviceDetection(gridConfig?: VoteyGridConfig): EnvironmentProviders;
export declare const VoteyIconNames: readonly ["logo-wyborek-sygnet", "menu-burger", "menu-dashboard", "menu-download", "menu-participants", "menu-settings", "menu-team", "menu-vote", "sp-arrow", "sp-check", "sp-correct", "sp-exclamation-mark", "sp-flag-poland", "sp-flag-united-kingdom", "sp-in-progress", "sp-incorrect", "sp-new", "ui-agenda", "ui-ai", "ui-arrow-right", "ui-attachment-thick", "ui-authorization", "ui-burger", "ui-calendar", "ui-camera-change", "ui-camera-off", "ui-camera-on", "ui-chat", "ui-chevron-down", "ui-chevron-left", "ui-chevron-right", "ui-chevron-up", "ui-close", "ui-close-v2", "ui-coin", "ui-copy", "ui-delete", "ui-download", "ui-edit", "ui-edit-thick", "ui-end", "ui-event-completed", "ui-event-invitation", "ui-event-notification", "ui-expand-arrow-down", "ui-expand-arrow-left", "ui-expand-arrow-right", "ui-expand-arrow-up", "ui-external", "ui-file-csv", "ui-file-doc", "ui-file-dwg", "ui-file-eml", "ui-file-jpg", "ui-file-mp3", "ui-file-mp4", "ui-file-pdf", "ui-file-png", "ui-file-ppt", "ui-file-rar", "ui-file-rtf", "ui-file-tif", "ui-file-txt", "ui-file-xls", "ui-file-xml", "ui-file-zip", "ui-filter", "ui-filter-add", "ui-full-screen", "ui-full-screen-v2", "ui-grid", "ui-hand", "ui-hang-up", "ui-language", "ui-microphone-off", "ui-microphone-on", "ui-minus", "ui-move", "ui-navigate", "ui-network", "ui-notification", "ui-option", "ui-participant", "ui-participants-list", "ui-participants-list-v2", "ui-pending", "ui-pin", "ui-plus", "ui-problem", "ui-proxy", "ui-proxy-thick", "ui-question", "ui-registration-confirmed", "ui-remind-password", "ui-save", "ui-search", "ui-send-again", "ui-send-again-v2", "ui-settings", "ui-share-screen", "ui-show-graph-thick", "ui-start", "ui-time", "ui-time-v2", "ui-turn-on-thick", "ui-unlimited", "ui-update", "ui-videoconference", "ui-visibility-off", "ui-visibility-on", "ui-voting", "ui-voting-new", "ui-voting-thick"];
type VoteyIcon = (typeof VoteyIconNames)[number];
interface VoteySvgRegistryEntry<Name extends string> {
  readonly name: Name;
  readonly path: string;
}
export declare const VoteyIconRegistryEntries: readonly VoteySvgRegistryEntry<VoteyIcon>[];
export declare const VoteyIllustrationNames: readonly ["bg-acknowledgments", "bg-add-participants", "bg-agenda", "bg-choose-subscription-plan", "bg-create-first-vote", "bg-create-first-vote-v2", "bg-download-report-event", "bg-download-report-voting", "bg-event-type-basic", "bg-event-type-general-meeting", "bg-forgot-password", "bg-home-screen-after-login", "bg-loading-screen", "bg-login", "bg-one-time-voting", "bg-participant-everyone", "bg-participant-first-group", "bg-participant-first-time", "bg-participant-first-time-v2", "bg-participant-man", "bg-participant-type-observer", "bg-participant-type-voter", "bg-participant-woman", "bg-point-voting", "bg-point-voting-v2", "bg-public-access-event", "bg-questionnaire", "bg-registration", "bg-results-preview-unavailable", "bg-test-event", "bg-vote-as-proxy", "bg-vote-yourself", "bg-voting-ended", "bg-voting-results", "bg-voting-started", "bg-voting-type-survey", "bg-voting-type-yes-no", "info-event-cost-analysis", "info-event-share-types", "info-set-up-event-send-invitations", "info-subscription-calculator", "info-view-voting-results", "logo-votey", "logo-wyborek", "logo-wyborek-white", "simple-anonymity-off", "simple-anonymity-off-v2", "simple-anonymity-on", "simple-anonymity-on-v2", "simple-avatar", "simple-chat", "simple-click", "simple-delivered", "simple-notification", "simple-open", "simple-pointer-hand", "simple-proxy", "simple-theme-dark", "simple-theme-light", "simple-voting-start-automatic", "spot-add-participants-email", "spot-add-participants-public-access", "spot-add-participants-sms", "spot-add-participants-unique-codes", "spot-agenda-visibility-off", "spot-agenda-visibility-off-v2", "spot-agenda-visibility-on", "spot-answer-method-multiple", "spot-answer-method-open-ended", "spot-answer-method-point-system", "spot-answer-method-single", "spot-chat-off", "spot-chat-on", "spot-forum-off", "spot-forum-on", "spot-interactive-video-conference", "spot-login-on-another-device", "spot-participants-pair", "spot-proxy", "spot-proxy-off", "spot-proxy-on", "spot-report-pdf-off", "spot-report-pdf-off-v2", "spot-report-pdf-on", "spot-report-pdf-on-v2", "spot-results-off", "spot-results-on", "spot-streaming", "spot-videoconference-off", "spot-videoconference-on", "spot-visibility-off", "spot-visibility-on", "spot-voice-communication", "spot-voting-editing-off", "spot-voting-editing-off-v2", "spot-voting-editing-on", "spot-voting-off", "spot-voting-on", "spot-voting-start-automatic", "spot-voting-start-automatic-v2", "spot-voting-start-manual", "spot-voting-yes-no"];
type VoteyIllustration = (typeof VoteyIllustrationNames)[number];
export declare const VoteyIllustrationRegistryEntries: readonly VoteySvgRegistryEntry<VoteyIllustration>[];
export declare class VoteyIconComponent {
  readonly ico: InputSignal<VoteyIcon | VoteyIllustration | "">;
  readonly ariaLabel: InputSignal<string>;
  readonly color: InputSignal<"accent" | "white" | "muted" | "">;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyIconComponent, "vt-icon", never, {
    "ico": {
      "alias": "ico";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "color": {
      "alias": "color";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare const VoteyInfoTileStates: readonly ["default", "running", "completed", "test", "not-launched", "scheduled"];
type VoteyInfoTileState = (typeof VoteyInfoTileStates)[number];
interface VoteyInfoTileItem {
  readonly id: string;
  readonly icon: VoteyIcon;
  readonly value: string | number;
}
export declare class VoteyInfoTileComponent {
  readonly title: InputSignal<string>;
  readonly items: InputSignal<readonly VoteyInfoTileItem[]>;
  readonly illustration: InputSignal<VoteyIllustration | "">;
  readonly state: InputSignal<VoteyInfoTileState>;
  readonly statusLabel: InputSignal<string>;
  protected readonly tileClasses: Signal<string>;
  protected readonly showStatus: Signal<boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyInfoTileComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyInfoTileComponent, "vt-info-tile", never, {
    "title": {
      "alias": "title";
      "required": true;
      "isSignal": true;
    };
    "items": {
      "alias": "items";
      "required": false;
      "isSignal": true;
    };
    "illustration": {
      "alias": "illustration";
      "required": false;
      "isSignal": true;
    };
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "statusLabel": {
      "alias": "statusLabel";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
interface VoteySvgRegistryConfig {
  readonly assetBaseUrl?: string;
}
export declare const VOTEY_SVG_REGISTRY_CONFIG: InjectionToken<VoteySvgRegistryConfig>;
export declare class VoteySvgRegistryService {
  private readonly matIconRegistry;
  private readonly domSanitizer;
  private readonly config;
  private registered;
  register(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteySvgRegistryService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare function provideVoteySvgRegistry(config?: VoteySvgRegistryConfig): EnvironmentProviders;
type VoteyTranslationParams = Record<string, string | number>;
interface VoteyTranslator {
  translate(key: string, params?: VoteyTranslationParams): string;
  getActiveLanguage?(): string;
}
export declare const VOTEY_TRANSLATOR: InjectionToken<VoteyTranslator>;
export declare class VoteyTranslatePipe implements PipeTransform {
  private readonly translator;
  transform(key: string | null | undefined, params?: VoteyTranslationParams): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTranslatePipe, never>;
  static ɵpipe: i0.ɵɵPipeDeclaration<VoteyTranslatePipe, "vtTranslate", true>;
}
export declare const VoteyButtonVariants: readonly ["primary", "secondary", "link", "danger", "ghost", "orange"];
export declare const VoteyButtonSizes: readonly ["large", "small"];
type VoteyButtonVariant = (typeof VoteyButtonVariants)[number];
type VoteyButtonSize = (typeof VoteyButtonSizes)[number];
type VoteyButtonType = "button" | "submit" | "reset";
type VoteyButtonAriaHasPopup = "dialog" | "grid" | "listbox" | "menu" | "tree" | boolean | null;
export declare class VoteyButtonComponent {
  readonly disabled: InputSignal<boolean>;
  readonly type: InputSignal<VoteyButtonType>;
  readonly variant: InputSignal<VoteyButtonVariant>;
  readonly size: InputSignal<VoteyButtonSize>;
  readonly text: InputSignal<string>;
  readonly ariaLabel: InputSignal<string>;
  readonly ico: InputSignal<VoteyIcon | "">;
  readonly badge: InputSignal<string | number | null>;
  readonly tooltipText: InputSignal<string>;
  readonly disabledNote: InputSignal<string>;
  readonly ariaExpanded: InputSignal<boolean | null>;
  readonly ariaHasPopup: InputSignal<VoteyButtonAriaHasPopup>;
  readonly ariaControls: InputSignal<string | null>;
  readonly iconColor: InputSignal<"accent" | "white" | "">;
  readonly pressed: OutputEmitterRef<void>;
  protected readonly buttonClasses: Signal<string>;
  protected readonly isIconButton: Signal<boolean>;
  protected readonly resolvedTooltipText: Signal<string>;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyButtonComponent, "vt-button", never, {
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "text": {
      "alias": "text";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "ico": {
      "alias": "ico";
      "required": false;
      "isSignal": true;
    };
    "badge": {
      "alias": "badge";
      "required": false;
      "isSignal": true;
    };
    "tooltipText": {
      "alias": "tooltipText";
      "required": false;
      "isSignal": true;
    };
    "disabledNote": {
      "alias": "disabledNote";
      "required": false;
      "isSignal": true;
    };
    "ariaExpanded": {
      "alias": "ariaExpanded";
      "required": false;
      "isSignal": true;
    };
    "ariaHasPopup": {
      "alias": "ariaHasPopup";
      "required": false;
      "isSignal": true;
    };
    "ariaControls": {
      "alias": "ariaControls";
      "required": false;
      "isSignal": true;
    };
    "iconColor": {
      "alias": "iconColor";
      "required": false;
      "isSignal": true;
    };
  }, {
    "pressed": "pressed";
  }, never, never, true, never>;
}
interface VoteyMenuItem {
  readonly id: string;
  readonly label: string;
  readonly disabled?: boolean;
}
export declare class VoteyMenuComponent {
  readonly items: InputSignal<readonly VoteyMenuItem[]>;
  readonly selectedId: InputSignal<string | null>;
  readonly dataCy: InputSignal<string | null>;
  readonly fullWidth: InputSignal<boolean>;
  readonly embedded: InputSignal<boolean>;
  readonly itemSelected: OutputEmitterRef<VoteyMenuItem>;
  readonly dismissed: OutputEmitterRef<void>;
  protected readonly menuItems: Signal<readonly ElementRef<HTMLButtonElement>[]>;
  protected readonly activeIndex: WritableSignal<number>;
  protected readonly resolvedActiveIndex: Signal<number>;
  focusFirst(): void;
  focusLast(): void;
  focusSelected(): void;
  scrollSelected(): void;
  protected handleItemFocus(index: number): void;
  protected handleItemPressed(item: VoteyMenuItem, index: number): void;
  protected handleKeydown(event: KeyboardEvent, index: number): void;
  private focusEnabledItem;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyMenuComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyMenuComponent, "vt-menu", never, {
    "items": {
      "alias": "items";
      "required": false;
      "isSignal": true;
    };
    "selectedId": {
      "alias": "selectedId";
      "required": false;
      "isSignal": true;
    };
    "dataCy": {
      "alias": "dataCy";
      "required": false;
      "isSignal": true;
    };
    "fullWidth": {
      "alias": "fullWidth";
      "required": false;
      "isSignal": true;
    };
    "embedded": {
      "alias": "embedded";
      "required": false;
      "isSignal": true;
    };
  }, {
    "itemSelected": "itemSelected";
    "dismissed": "dismissed";
  }, never, never, true, never>;
}
interface VoteyMultiSelectItem {
  readonly id: string;
  readonly label: string;
  readonly disabled?: boolean;
}
export declare class VoteyMultiSelectPopoverComponent {
  private readonly document;
  private readonly host;
  private readonly destroyRef;
  readonly items: InputSignal<readonly VoteyMultiSelectItem[]>;
  readonly selectedIds: InputSignal<readonly string[]>;
  readonly triggerText: InputSignal<string>;
  readonly triggerIcon: InputSignal<VoteyIcon | "">;
  readonly triggerVariant: InputSignal<VoteyButtonVariant>;
  readonly confirmText: InputSignal<string>;
  readonly cancelText: InputSignal<string>;
  readonly emptyText: InputSignal<string>;
  readonly ariaLabel: InputSignal<string>;
  readonly dataCy: InputSignal<string | null>;
  readonly confirmed: OutputEmitterRef<readonly string[]>;
  readonly dismissed: OutputEmitterRef<void>;
  protected readonly isOpen: WritableSignal<boolean>;
  protected readonly itemControls: WritableSignal<Readonly<Record<string, FormControl<boolean>>>>;
  protected readonly hasItems: Signal<boolean>;
  protected readonly currentTriggerIcon: Signal<VoteyIcon | "">;
  private readonly draftSelectedIds;
  private readonly handlePointerDown;
  constructor();
  protected toggle(): void;
  protected toggleItem(item: VoteyMultiSelectItem, checked: boolean): void;
  protected confirm(): void;
  protected dismiss(): void;
  protected handlePanelKeydown(event: KeyboardEvent): void;
  private open;
  private close;
  private createItemControls;
  private handleOutsidePointerDown;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyMultiSelectPopoverComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyMultiSelectPopoverComponent, "vt-multi-select-popover", never, {
    "items": {
      "alias": "items";
      "required": false;
      "isSignal": true;
    };
    "selectedIds": {
      "alias": "selectedIds";
      "required": false;
      "isSignal": true;
    };
    "triggerText": {
      "alias": "triggerText";
      "required": true;
      "isSignal": true;
    };
    "triggerIcon": {
      "alias": "triggerIcon";
      "required": false;
      "isSignal": true;
    };
    "triggerVariant": {
      "alias": "triggerVariant";
      "required": false;
      "isSignal": true;
    };
    "confirmText": {
      "alias": "confirmText";
      "required": true;
      "isSignal": true;
    };
    "cancelText": {
      "alias": "cancelText";
      "required": false;
      "isSignal": true;
    };
    "emptyText": {
      "alias": "emptyText";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": true;
      "isSignal": true;
    };
    "dataCy": {
      "alias": "dataCy";
      "required": false;
      "isSignal": true;
    };
  }, {
    "confirmed": "confirmed";
    "dismissed": "dismissed";
  }, never, never, true, never>;
}
interface VoteyPopoverContentContext {
  readonly close: () => void;
}
export declare class VoteyPopoverContentDirective {
  readonly template: TemplateRef<VoteyPopoverContentContext>;
  static ngTemplateContextGuard(_directive: VoteyPopoverContentDirective, context: unknown): context is VoteyPopoverContentContext;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyPopoverContentDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<VoteyPopoverContentDirective, "ng-template[vtPopoverContent]", never, {}, {}, never, never, true, never>;
}
export declare const VoteyPopoverPlacements: readonly ["bottom-end", "bottom-start", "top-end", "top-start"];
type VoteyPopoverPlacement = (typeof VoteyPopoverPlacements)[number];
export declare class VoteyPopoverComponent {
  readonly ariaLabel: InputSignal<string>;
  readonly triggerText: InputSignal<string>;
  readonly triggerIcon: InputSignal<VoteyIcon | "">;
  readonly openIcon: InputSignal<VoteyIcon | "">;
  readonly triggerVariant: InputSignal<VoteyButtonVariant>;
  readonly triggerSize: InputSignal<VoteyButtonSize>;
  readonly badge: InputSignal<string | number | null>;
  readonly disabled: InputSignal<boolean>;
  readonly placement: InputSignal<VoteyPopoverPlacement>;
  readonly openedChange: OutputEmitterRef<boolean>;
  private readonly opened;
  readonly isOpen: Signal<boolean>;
  protected readonly trigger: Signal<ElementRef<HTMLElement>>;
  private readonly menuTrigger;
  protected readonly content: Signal<VoteyPopoverContentDirective | undefined>;
  protected readonly context: VoteyPopoverContentContext;
  protected readonly currentIcon: Signal<VoteyIcon | "">;
  protected readonly menuPositionX: Signal<MenuPositionX>;
  protected readonly menuPositionY: Signal<MenuPositionY>;
  constructor();
  open(): void;
  close(): void;
  toggle(): void;
  protected handleOpenedChange(open: boolean): void;
  protected handleContentKeydown(event: KeyboardEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyPopoverComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyPopoverComponent, "vt-popover", never, {
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": true;
      "isSignal": true;
    };
    "triggerText": {
      "alias": "triggerText";
      "required": false;
      "isSignal": true;
    };
    "triggerIcon": {
      "alias": "triggerIcon";
      "required": false;
      "isSignal": true;
    };
    "openIcon": {
      "alias": "openIcon";
      "required": false;
      "isSignal": true;
    };
    "triggerVariant": {
      "alias": "triggerVariant";
      "required": false;
      "isSignal": true;
    };
    "triggerSize": {
      "alias": "triggerSize";
      "required": false;
      "isSignal": true;
    };
    "badge": {
      "alias": "badge";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "placement": {
      "alias": "placement";
      "required": false;
      "isSignal": true;
    };
  }, {
    "openedChange": "openedChange";
  }, ["content"], ["*"], true, never>;
}
interface VoteyHelpPopoverSection {
  readonly heading?: string;
  readonly paragraphs: readonly string[];
}
interface VoteyHelpPopoverContent {
  readonly title: string;
  readonly illustration?: VoteyIllustration;
  readonly sections: readonly VoteyHelpPopoverSection[];
  readonly action?: {
    readonly label: string;
    readonly href: string;
  };
}
export declare class VoteyHelpPopoverComponent {
  readonly content: InputSignal<VoteyHelpPopoverContent>;
  readonly placement: InputSignal<VoteyPopoverPlacement>;
  readonly disabled: InputSignal<boolean>;
  readonly openedChange: OutputEmitterRef<boolean>;
  readonly actionPressed: OutputEmitterRef<MouseEvent>;
  protected readonly customContent: Signal<VoteyPopoverContentDirective | undefined>;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyHelpPopoverComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyHelpPopoverComponent, "vt-help-popover", never, {
    "content": {
      "alias": "content";
      "required": true;
      "isSignal": true;
    };
    "placement": {
      "alias": "placement";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
  }, {
    "openedChange": "openedChange";
    "actionPressed": "actionPressed";
  }, ["customContent"], never, true, never>;
}
export declare class VoteyFormControlApplyDirective<T> {
  formControl: FormControl<T | null>;
  set staticValue(value: T | null | undefined);
  set initialValue(value: T | null | undefined);
  set control(control: FormControl<T | null> | null | undefined);
  set disable(disabled: boolean | undefined);
  set block(blocked: boolean);
  get blocked(): boolean;
  get touched(): boolean;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyFormControlApplyDirective<any>, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<VoteyFormControlApplyDirective<any>, "[vtFormControlApply]", never, {
    "staticValue": {
      "alias": "staticValue";
      "required": false;
    };
    "initialValue": {
      "alias": "initialValue";
      "required": false;
    };
    "control": {
      "alias": "control";
      "required": false;
    };
    "disable": {
      "alias": "disable";
      "required": false;
    };
    "block": {
      "alias": "block";
      "required": false;
    };
  }, {}, never, never, true, never>;
}
type VoteyCheckboxLabelPosition = "before" | "after";
export declare class VoteyCheckboxComponent extends VoteyFormControlApplyDirective<boolean> {
  readonly indeterminate: ModelSignal<boolean>;
  readonly disabled: InputSignal<boolean>;
  readonly required: InputSignal<boolean>;
  readonly error: InputSignal<boolean>;
  readonly label: InputSignal<string>;
  readonly labelPosition: InputSignal<VoteyCheckboxLabelPosition>;
  readonly id: InputSignal<string>;
  readonly name: InputSignal<string>;
  readonly value: InputSignal<string>;
  readonly ignoredErrors: InputSignal<string[]>;
  readonly changed: OutputEmitterRef<boolean>;
  constructor();
  protected get errorKeys(): string[];
  private readonly svgRegistryConfig;
  protected readonly checkmarkMaskUrl: string;
  protected handleChange(event: MatCheckboxChange): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyCheckboxComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyCheckboxComponent, "vt-checkbox", never, {
    "indeterminate": {
      "alias": "indeterminate";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "required": {
      "alias": "required";
      "required": false;
      "isSignal": true;
    };
    "error": {
      "alias": "error";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "labelPosition": {
      "alias": "labelPosition";
      "required": false;
      "isSignal": true;
    };
    "id": {
      "alias": "id";
      "required": false;
      "isSignal": true;
    };
    "name": {
      "alias": "name";
      "required": false;
      "isSignal": true;
    };
    "value": {
      "alias": "value";
      "required": false;
      "isSignal": true;
    };
    "ignoredErrors": {
      "alias": "ignoredErrors";
      "required": false;
      "isSignal": true;
    };
  }, {
    "indeterminate": "indeterminateChange";
    "changed": "changed";
  }, never, ["*"], true, never>;
}
export declare const VoteyFilePickerValidationErrors: readonly ["invalidType", "fileTooLarge", "totalTooLarge", "tooManyFiles"];
type VoteyFilePickerValidationError = (typeof VoteyFilePickerValidationErrors)[number];
type VoteyFilePickerValidationErrorKeys = Readonly<Partial<Record<VoteyFilePickerValidationError, string>>>;
declare const filePickerVariants: readonly ["compact", "dropzone"];
declare const filePickerFileStates: readonly ["done", "pending", "uploading", "error"];
type VoteyFilePickerVariant = (typeof filePickerVariants)[number];
type VoteyFilePickerFileState = (typeof filePickerFileStates)[number];
interface VoteyFilePickerFile {
  readonly id: string;
  readonly filename: string;
  readonly meta?: string;
  readonly state?: VoteyFilePickerFileState;
  readonly progress?: number | null;
  readonly speed?: string;
  readonly icon?: VoteyIcon;
  readonly statusText?: string;
}
interface VoteyFilePickerRejection {
  readonly files: readonly File[];
  readonly errors: readonly VoteyFilePickerValidationError[];
}
export declare class VoteyFilePickerComponent extends VoteyFormControlApplyDirective<File> implements OnDestroy {
  protected readonly variantNames: Readonly<Record<VoteyFilePickerVariant, VoteyFilePickerVariant>>;
  protected readonly fileStateNames: Readonly<Record<VoteyFilePickerFileState, VoteyFilePickerFileState>>;
  readonly variant: InputSignal<VoteyFilePickerVariant>;
  readonly filename: InputSignal<string>;
  readonly label: InputSignal<string>;
  readonly emptyText: InputSignal<string>;
  readonly actionText: InputSignal<string>;
  readonly disabled: InputSignalWithTransform<boolean, unknown>;
  readonly loading: InputSignalWithTransform<boolean, unknown>;
  readonly progress: InputSignalWithTransform<number | null, unknown>;
  readonly name: InputSignal<string>;
  readonly accept: InputSignal<string>;
  readonly capture: InputSignal<string>;
  readonly dataCy: InputSignal<string>;
  readonly multiple: InputSignalWithTransform<boolean, unknown>;
  readonly dropEnabled: InputSignalWithTransform<boolean, unknown>;
  readonly clearable: InputSignalWithTransform<boolean, unknown>;
  readonly clearText: InputSignal<string>;
  readonly loadingText: InputSignal<string>;
  readonly dropzoneTitle: InputSignal<string>;
  readonly dropzoneHint: InputSignal<string>;
  readonly dropzoneActionText: InputSignal<string>;
  readonly doneText: InputSignal<string>;
  readonly pendingText: InputSignal<string>;
  readonly previewText: InputSignal<string>;
  readonly uploadErrorText: InputSignal<string>;
  readonly retryText: InputSignal<string>;
  readonly cancelText: InputSignal<string>;
  readonly files: InputSignal<readonly VoteyFilePickerFile[] | null>;
  readonly allowedExtensions: InputSignal<readonly string[]>;
  readonly allowedMimeTypes: InputSignal<readonly string[]>;
  readonly maxFileSizeBytes: InputSignalWithTransform<number | null, unknown>;
  readonly maxTotalSizeBytes: InputSignalWithTransform<number | null, unknown>;
  readonly currentTotalSizeBytes: InputSignalWithTransform<number, unknown>;
  readonly maxFiles: InputSignalWithTransform<number | null, unknown>;
  readonly currentFilesCount: InputSignalWithTransform<number, unknown>;
  readonly validationErrorKeys: InputSignal<VoteyFilePickerValidationErrorKeys>;
  readonly ignoredErrors: InputSignal<string[]>;
  readonly changed: OutputEmitterRef<File | null>;
  readonly filesChanged: OutputEmitterRef<readonly File[]>;
  readonly cleared: OutputEmitterRef<void>;
  readonly cancelled: OutputEmitterRef<void>;
  readonly rejected: OutputEmitterRef<VoteyFilePickerRejection>;
  readonly fileRemoved: OutputEmitterRef<VoteyFilePickerFile>;
  readonly fileRetry: OutputEmitterRef<VoteyFilePickerFile>;
  readonly fileCancelled: OutputEmitterRef<VoteyFilePickerFile>;
  readonly filePreview: OutputEmitterRef<VoteyFilePickerFile>;
  protected readonly fileInput: Signal<ElementRef<HTMLInputElement> | undefined>;
  private readonly formDisabled;
  private readonly formControlStateVersion;
  private readonly selectedFiles;
  private readonly dragDepth;
  private formControlEventsSubscription;
  protected readonly hasFile: Signal<boolean>;
  protected readonly resolvedFilename: Signal<string>;
  protected readonly resolvedFileIcon: Signal<VoteyIcon>;
  protected readonly isDragging: Signal<boolean>;
  protected readonly isLoading: Signal<boolean>;
  protected readonly isDropzone: Signal<boolean>;
  protected readonly dropzoneHintParams: Signal<VoteyTranslationParams>;
  protected readonly effectiveMultiple: Signal<boolean>;
  protected readonly displayedFiles: Signal<readonly VoteyFilePickerFile[]>;
  protected readonly effectiveDisabled: Signal<boolean>;
  protected readonly isRequired: Signal<boolean>;
  private readonly resolvedAcceptedFormats;
  private readonly resolvedMaxFileSize;
  protected get errorKeys(): string[];
  constructor();
  set control(control: FormControl<File | null> | null | undefined);
  ngOnDestroy(): void;
  open(): void;
  protected handleChange(event: Event): void;
  protected handleDragEnter(event: DragEvent): void;
  protected handleDragOver(event: DragEvent): void;
  protected handleDragLeave(event: DragEvent): void;
  protected handleDrop(event: DragEvent): void;
  clear(): void;
  protected handleFileRemoved(file: VoteyFilePickerFile): void;
  protected handleFileRetry(file: VoteyFilePickerFile): void;
  protected handleFilePreview(file: VoteyFilePickerFile): void;
  protected handleFileCancelled(file: VoteyFilePickerFile): void;
  protected handleFileAction(file: VoteyFilePickerFile): void;
  protected handleDropzoneClick(event: MouseEvent): void;
  protected handleDropzoneKeydown(event: KeyboardEvent): void;
  protected handleCancel(): void;
  private observeFormControl;
  private syncFormControlState;
  private resetNativeInput;
  private canHandleFileDrag;
  private selectFiles;
  private getValidationErrors;
  private isAllowedFile;
  private applyValidationErrors;
  private clearValidationErrors;
  private withoutFilePickerErrors;
  private getValidationErrorKey;
  private commitFiles;
  private toFilePickerFile;
  private getFileIcon;
  private getFilePickerFileId;
  private formatFileSize;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyFilePickerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyFilePickerComponent, "vt-file-picker", never, {
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "filename": {
      "alias": "filename";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "emptyText": {
      "alias": "emptyText";
      "required": false;
      "isSignal": true;
    };
    "actionText": {
      "alias": "actionText";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "loading": {
      "alias": "loading";
      "required": false;
      "isSignal": true;
    };
    "progress": {
      "alias": "progress";
      "required": false;
      "isSignal": true;
    };
    "name": {
      "alias": "name";
      "required": false;
      "isSignal": true;
    };
    "accept": {
      "alias": "accept";
      "required": false;
      "isSignal": true;
    };
    "capture": {
      "alias": "capture";
      "required": false;
      "isSignal": true;
    };
    "dataCy": {
      "alias": "dataCy";
      "required": false;
      "isSignal": true;
    };
    "multiple": {
      "alias": "multiple";
      "required": false;
      "isSignal": true;
    };
    "dropEnabled": {
      "alias": "dropEnabled";
      "required": false;
      "isSignal": true;
    };
    "clearable": {
      "alias": "clearable";
      "required": false;
      "isSignal": true;
    };
    "clearText": {
      "alias": "clearText";
      "required": false;
      "isSignal": true;
    };
    "loadingText": {
      "alias": "loadingText";
      "required": false;
      "isSignal": true;
    };
    "dropzoneTitle": {
      "alias": "dropzoneTitle";
      "required": false;
      "isSignal": true;
    };
    "dropzoneHint": {
      "alias": "dropzoneHint";
      "required": false;
      "isSignal": true;
    };
    "dropzoneActionText": {
      "alias": "dropzoneActionText";
      "required": false;
      "isSignal": true;
    };
    "doneText": {
      "alias": "doneText";
      "required": false;
      "isSignal": true;
    };
    "pendingText": {
      "alias": "pendingText";
      "required": false;
      "isSignal": true;
    };
    "previewText": {
      "alias": "previewText";
      "required": false;
      "isSignal": true;
    };
    "uploadErrorText": {
      "alias": "uploadErrorText";
      "required": false;
      "isSignal": true;
    };
    "retryText": {
      "alias": "retryText";
      "required": false;
      "isSignal": true;
    };
    "cancelText": {
      "alias": "cancelText";
      "required": false;
      "isSignal": true;
    };
    "files": {
      "alias": "files";
      "required": false;
      "isSignal": true;
    };
    "allowedExtensions": {
      "alias": "allowedExtensions";
      "required": false;
      "isSignal": true;
    };
    "allowedMimeTypes": {
      "alias": "allowedMimeTypes";
      "required": false;
      "isSignal": true;
    };
    "maxFileSizeBytes": {
      "alias": "maxFileSizeBytes";
      "required": false;
      "isSignal": true;
    };
    "maxTotalSizeBytes": {
      "alias": "maxTotalSizeBytes";
      "required": false;
      "isSignal": true;
    };
    "currentTotalSizeBytes": {
      "alias": "currentTotalSizeBytes";
      "required": false;
      "isSignal": true;
    };
    "maxFiles": {
      "alias": "maxFiles";
      "required": false;
      "isSignal": true;
    };
    "currentFilesCount": {
      "alias": "currentFilesCount";
      "required": false;
      "isSignal": true;
    };
    "validationErrorKeys": {
      "alias": "validationErrorKeys";
      "required": false;
      "isSignal": true;
    };
    "ignoredErrors": {
      "alias": "ignoredErrors";
      "required": false;
      "isSignal": true;
    };
  }, {
    "changed": "changed";
    "filesChanged": "filesChanged";
    "cleared": "cleared";
    "cancelled": "cancelled";
    "rejected": "rejected";
    "fileRemoved": "fileRemoved";
    "fileRetry": "fileRetry";
    "fileCancelled": "fileCancelled";
    "filePreview": "filePreview";
  }, never, never, true, never>;
}
export declare class VoteyFormErrorComponent {
  readonly errors: InputSignal<string[]>;
  readonly ignoredErrors: InputSignal<string[]>;
  protected readonly visibleErrors: Signal<string[]>;
  private toTranslationKey;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyFormErrorComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyFormErrorComponent, "vt-form-error", never, {
    "errors": {
      "alias": "errors";
      "required": false;
      "isSignal": true;
    };
    "ignoredErrors": {
      "alias": "ignoredErrors";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class VoteyChipComponent {
  readonly label: InputSignal<string>;
  readonly removeTooltip: InputSignal<string>;
  readonly showRemove: InputSignal<boolean>;
  readonly disabled: InputSignal<boolean>;
  readonly removed: OutputEmitterRef<void>;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyChipComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyChipComponent, "vt-chip", never, {
    "label": {
      "alias": "label";
      "required": true;
      "isSignal": true;
    };
    "removeTooltip": {
      "alias": "removeTooltip";
      "required": true;
      "isSignal": true;
    };
    "showRemove": {
      "alias": "showRemove";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
  }, {
    "removed": "removed";
  }, never, never, true, never>;
}
interface VoteyTabContentContext {
  readonly $implicit: VoteyTabItem;
}
export declare class VoteyTabContentDirective {
  readonly vtTabContent: InputSignal<string>;
  readonly template: TemplateRef<VoteyTabContentContext>;
  static ngTemplateContextGuard(_directive: VoteyTabContentDirective, context: unknown): context is VoteyTabContentContext;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTabContentDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<VoteyTabContentDirective, "ng-template[vtTabContent]", never, {
    "vtTabContent": {
      "alias": "vtTabContent";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
interface VoteyTabItem {
  readonly id: string;
  readonly label: string;
  readonly count?: number | null;
  readonly disabled?: boolean;
}
interface TabView {
  readonly item: VoteyTabItem;
  readonly template: TemplateRef<VoteyTabContentContext> | null;
  readonly context: VoteyTabContentContext;
}
export declare class VoteyTabsComponent {
  readonly items: InputSignal<readonly VoteyTabItem[]>;
  readonly selectedId: InputSignal<string>;
  readonly ariaLabel: InputSignal<string>;
  readonly selectionChange: OutputEmitterRef<string>;
  private readonly contents;
  private readonly reducedMotion;
  protected readonly animationDuration: Signal<string>;
  protected readonly selectedIndex: Signal<number>;
  protected readonly tabViews: Signal<readonly TabView[]>;
  protected select(event: MatTabChangeEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTabsComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyTabsComponent, "vt-tabs", never, {
    "items": {
      "alias": "items";
      "required": true;
      "isSignal": true;
    };
    "selectedId": {
      "alias": "selectedId";
      "required": true;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": true;
      "isSignal": true;
    };
  }, {
    "selectionChange": "selectionChange";
  }, ["contents"], never, true, never>;
}
interface PaginationEvent {
  page: number;
  size: number;
  search?: string;
  sort?: string | null;
}
interface PaginatedList<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  loading?: boolean;
}
export declare const defaultFetchParams: Readonly<PaginationEvent>;
export declare const noPaginationParams: Readonly<PaginationEvent>;
export declare const emptyPaginatedList: Readonly<PaginatedList<never>>;
export declare const emptyPaginatedListLoading: Readonly<PaginatedList<never>>;
type VoteyPaginationEvent = PaginationEvent;
export declare class VoteyPaginationComponent {
  readonly page: InputSignal<number>;
  readonly size: InputSignal<number>;
  readonly totalElements: InputSignal<number>;
  readonly pageSizeOptions: InputSignal<readonly number[]>;
  readonly disabled: InputSignal<boolean>;
  readonly loading: InputSignal<boolean>;
  readonly pagination: OutputEmitterRef<PaginationEvent>;
  protected readonly sizeControl: FormControl<number | null>;
  protected readonly pageCount: Signal<number>;
  protected readonly currentPage: Signal<number>;
  protected readonly visiblePages: Signal<number[]>;
  protected readonly startItem: Signal<number>;
  protected readonly endItem: Signal<number>;
  protected readonly rangeText: Signal<string>;
  constructor();
  protected selectPage(page: number): void;
  protected selectSize(value: unknown): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyPaginationComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyPaginationComponent, "vt-pagination", never, {
    "page": {
      "alias": "page";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "totalElements": {
      "alias": "totalElements";
      "required": false;
      "isSignal": true;
    };
    "pageSizeOptions": {
      "alias": "pageSizeOptions";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "loading": {
      "alias": "loading";
      "required": false;
      "isSignal": true;
    };
  }, {
    "pagination": "pagination";
  }, never, never, true, never>;
}
export declare const VoteySelectVariants: readonly ["boxed", "compact"];
type VoteySelectVariant = (typeof VoteySelectVariants)[number];
type VoteySelectPanelPosition = "above" | "below";
interface VtOption<T = unknown> {
  readonly label: string;
  readonly value: T;
  readonly disabled?: boolean;
}
type VoteySelectSearchFn = (searchTerm: string, option: unknown) => boolean;
type SelectOptionView = {
  readonly avatarUrl: string;
  readonly description: string;
  readonly disabled: boolean;
  readonly flagClass: string;
  readonly label: string;
  readonly option: unknown;
  readonly value: unknown;
};
export declare class VoteySelectComponent extends VoteyFormControlApplyDirective<unknown> {
  private readonly document;
  private readonly destroyRef;
  private readonly outsidePointerDownListener;
  private readonly backdropPointerDownListener;
  private backdropListenerTimeout;
  private overlayBackdrop;
  private readonly searchChanges;
  readonly options: InputSignal<readonly unknown[]>;
  readonly variant: InputSignal<VoteySelectVariant>;
  readonly panelPosition: InputSignal<VoteySelectPanelPosition>;
  readonly label: InputSignal<string>;
  readonly placeholder: InputSignal<string>;
  readonly bindLabel: InputSignal<string>;
  readonly bindValue: InputSignal<string>;
  readonly id: InputSignal<string>;
  readonly name: InputSignal<string>;
  readonly dataCy: InputSignal<string>;
  readonly multiple: InputSignalWithTransform<boolean, unknown>;
  readonly disabled: InputSignalWithTransform<boolean, unknown>;
  readonly flagSelect: InputSignalWithTransform<boolean, unknown>;
  readonly clearable: InputSignalWithTransform<boolean, unknown>;
  readonly clearTooltip: InputSignal<string>;
  readonly showSelectionChips: InputSignalWithTransform<boolean, unknown>;
  readonly searchable: InputSignalWithTransform<boolean, unknown>;
  readonly searchDebounceTime: InputSignal<number>;
  readonly searchPlaceholder: InputSignal<string>;
  readonly customSearchFn: InputSignal<VoteySelectSearchFn | null>;
  readonly withSelectionActions: InputSignalWithTransform<boolean, unknown>;
  readonly withSelectionSearch: InputSignalWithTransform<boolean, unknown>;
  readonly selectionCancelText: InputSignal<string>;
  readonly selectionUpdateText: InputSignal<string>;
  readonly nonRemovableValues: InputSignal<readonly (string | number)[]>;
  readonly optionAvatarField: InputSignal<string>;
  readonly optionDescriptionField: InputSignal<string>;
  readonly optionFlagField: InputSignal<string>;
  readonly flagClass: InputSignal<string>;
  readonly translateOptions: InputSignalWithTransform<boolean, unknown>;
  readonly closeOnSelect: InputSignalWithTransform<boolean, unknown>;
  readonly tooltip: InputSignal<string>;
  readonly disabledNote: InputSignal<string>;
  readonly removeTooltip: InputSignal<string>;
  readonly ignoredErrors: InputSignal<string[]>;
  readonly selectionChange: OutputEmitterRef<unknown>;
  readonly change: OutputEmitterRef<unknown>;
  readonly customSearch: OutputEmitterRef<string>;
  protected readonly isOpen: import("@angular/core").WritableSignal<boolean>;
  protected readonly searchTerm: import("@angular/core").WritableSignal<string>;
  protected readonly matSelect: Signal<MatSelect | undefined>;
  protected readonly selectionActionControl: FormControl<unknown | null>;
  protected readonly optionViews: Signal<readonly SelectOptionView[]>;
  protected readonly filteredOptionViews: Signal<readonly SelectOptionView[]>;
  protected readonly resolvedTooltip: Signal<string>;
  protected readonly renderedOptionViews: Signal<readonly (SelectOptionView & {
    readonly hidden: boolean;
  })[]>;
  constructor();
  ngOnInit(): void;
  ngAfterViewInit(): void;
  private observeSearchChanges;
  protected get isRequired(): boolean;
  protected get hasError(): boolean;
  protected get errorKeys(): string[];
  protected get selectedOptions(): readonly SelectOptionView[];
  protected get selectedOption(): SelectOptionView | null;
  protected get canClear(): boolean;
  protected get selectionControl(): FormControl<unknown | null>;
  protected get isSelectionActionMode(): boolean;
  protected get isSearchEnabled(): boolean;
  protected handleSelectionChange(event: MatSelectChange): void;
  protected handleOpenedChange(isOpen: boolean): void;
  protected handleSearchInput(event: Event): void;
  protected openSelect(event: MouseEvent): void;
  private closeOnOutsidePointerDown;
  private addBackdropListener;
  private scheduleBackdropListener;
  private removeBackdropListener;
  private clearBackdropListenerTimeout;
  protected stopPanelEvent(event: Event): void;
  protected clearSelection(event: Event): void;
  protected cancelSelectionActions(): void;
  protected updateSelectionActions(): void;
  protected removeSelection(option: SelectOptionView): void;
  private getOptionLabel;
  private getOptionValue;
  private getOptionText;
  private getBoundOptionProperty;
  private isOptionDisabled;
  private matchesSearch;
  protected isOptionRemovable(option: SelectOptionView): boolean;
  private resolveValueWithNonRemovable;
  private normalizeOptionValue;
  private toTrimmedString;
  private emitChange;
  private isVtOption;
  private toDisplayValue;
  private toArray;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteySelectComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteySelectComponent, "vt-select", never, {
    "options": {
      "alias": "options";
      "required": true;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "panelPosition": {
      "alias": "panelPosition";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "bindLabel": {
      "alias": "bindLabel";
      "required": false;
      "isSignal": true;
    };
    "bindValue": {
      "alias": "bindValue";
      "required": false;
      "isSignal": true;
    };
    "id": {
      "alias": "id";
      "required": false;
      "isSignal": true;
    };
    "name": {
      "alias": "name";
      "required": false;
      "isSignal": true;
    };
    "dataCy": {
      "alias": "dataCy";
      "required": false;
      "isSignal": true;
    };
    "multiple": {
      "alias": "multiple";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "flagSelect": {
      "alias": "flagSelect";
      "required": false;
      "isSignal": true;
    };
    "clearable": {
      "alias": "clearable";
      "required": false;
      "isSignal": true;
    };
    "clearTooltip": {
      "alias": "clearTooltip";
      "required": false;
      "isSignal": true;
    };
    "showSelectionChips": {
      "alias": "showSelectionChips";
      "required": false;
      "isSignal": true;
    };
    "searchable": {
      "alias": "searchable";
      "required": false;
      "isSignal": true;
    };
    "searchDebounceTime": {
      "alias": "searchDebounceTime";
      "required": false;
      "isSignal": true;
    };
    "searchPlaceholder": {
      "alias": "searchPlaceholder";
      "required": false;
      "isSignal": true;
    };
    "customSearchFn": {
      "alias": "customSearchFn";
      "required": false;
      "isSignal": true;
    };
    "withSelectionActions": {
      "alias": "withSelectionActions";
      "required": false;
      "isSignal": true;
    };
    "withSelectionSearch": {
      "alias": "withSelectionSearch";
      "required": false;
      "isSignal": true;
    };
    "selectionCancelText": {
      "alias": "selectionCancelText";
      "required": false;
      "isSignal": true;
    };
    "selectionUpdateText": {
      "alias": "selectionUpdateText";
      "required": false;
      "isSignal": true;
    };
    "nonRemovableValues": {
      "alias": "nonRemovableValues";
      "required": false;
      "isSignal": true;
    };
    "optionAvatarField": {
      "alias": "optionAvatarField";
      "required": false;
      "isSignal": true;
    };
    "optionDescriptionField": {
      "alias": "optionDescriptionField";
      "required": false;
      "isSignal": true;
    };
    "optionFlagField": {
      "alias": "optionFlagField";
      "required": false;
      "isSignal": true;
    };
    "flagClass": {
      "alias": "flagClass";
      "required": false;
      "isSignal": true;
    };
    "translateOptions": {
      "alias": "translateOptions";
      "required": false;
      "isSignal": true;
    };
    "closeOnSelect": {
      "alias": "closeOnSelect";
      "required": false;
      "isSignal": true;
    };
    "tooltip": {
      "alias": "tooltip";
      "required": false;
      "isSignal": true;
    };
    "disabledNote": {
      "alias": "disabledNote";
      "required": false;
      "isSignal": true;
    };
    "removeTooltip": {
      "alias": "removeTooltip";
      "required": false;
      "isSignal": true;
    };
    "ignoredErrors": {
      "alias": "ignoredErrors";
      "required": false;
      "isSignal": true;
    };
  }, {
    "selectionChange": "selectionChange";
    "change": "change";
    "customSearch": "customSearch";
  }, never, never, true, never>;
}
type VoteyRadioButtonLabelPosition = "before" | "after";
interface VtRadioOptionBase<T> {
  readonly value: T;
  readonly disabled?: boolean;
  readonly required?: boolean;
  readonly error?: boolean;
  readonly labelPosition?: VoteyRadioButtonLabelPosition;
  readonly id?: string;
  readonly className?: string;
  readonly dataCy?: string;
}
type VtRadioOption<T = unknown> = VtRadioOptionBase<T> & ({
  readonly label: string;
  readonly ariaLabel?: string;
} | {
  readonly label?: never;
  readonly ariaLabel: string;
});
export declare class VoteyRadioButtonComponent extends VoteyFormControlApplyDirective<unknown> {
  private readonly translator;
  private readonly optionContents;
  readonly options: InputSignal<readonly VtRadioOption[]>;
  readonly groupName: InputSignal<string>;
  readonly groupLabelPosition: InputSignal<VoteyRadioButtonLabelPosition>;
  readonly groupDisabled: InputSignal<boolean>;
  readonly groupRequired: InputSignal<boolean>;
  readonly groupClass: InputSignal<string>;
  readonly tooltip: InputSignal<string>;
  readonly disabledNote: InputSignal<string>;
  readonly ignoredErrors: InputSignal<string[]>;
  readonly change: OutputEmitterRef<MatRadioChange>;
  protected readonly groupAccessibleLabel: Signal<string>;
  protected readonly resolvedTooltip: Signal<string>;
  protected readonly optionContentTemplates: Signal<Readonly<Record<string, TemplateRef<unknown>>>>;
  protected get errorKeys(): string[];
  protected handleChange(event: MatRadioChange): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyRadioButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyRadioButtonComponent, "vt-radio-button", never, {
    "options": {
      "alias": "options";
      "required": true;
      "isSignal": true;
    };
    "groupName": {
      "alias": "groupName";
      "required": false;
      "isSignal": true;
    };
    "groupLabelPosition": {
      "alias": "groupLabelPosition";
      "required": false;
      "isSignal": true;
    };
    "groupDisabled": {
      "alias": "groupDisabled";
      "required": false;
      "isSignal": true;
    };
    "groupRequired": {
      "alias": "groupRequired";
      "required": false;
      "isSignal": true;
    };
    "groupClass": {
      "alias": "groupClass";
      "required": false;
      "isSignal": true;
    };
    "tooltip": {
      "alias": "tooltip";
      "required": false;
      "isSignal": true;
    };
    "disabledNote": {
      "alias": "disabledNote";
      "required": false;
      "isSignal": true;
    };
    "ignoredErrors": {
      "alias": "ignoredErrors";
      "required": false;
      "isSignal": true;
    };
  }, {
    "change": "change";
  }, ["optionContents"], never, true, never>;
}
export declare class VoteyRadioOptionContentDirective {
  readonly optionId: InputSignal<string>;
  readonly templateRef: TemplateRef<unknown>;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyRadioOptionContentDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<VoteyRadioOptionContentDirective, "ng-template[vtRadioOptionContent]", never, {
    "optionId": {
      "alias": "vtRadioOptionContent";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class VoteyTextAreaComponent extends VoteyFormControlApplyDirective<string> {
  private readonly fallbackId;
  readonly label: InputSignal<string>;
  readonly placeholder: InputSignal<string>;
  readonly helper: InputSignal<string>;
  readonly limitDescription: InputSignal<string>;
  readonly disabled: InputSignalWithTransform<boolean, unknown>;
  readonly spellcheck: InputSignalWithTransform<boolean, unknown>;
  readonly minLength: InputSignal<number | null>;
  readonly maxLength: InputSignal<number | null>;
  readonly id: InputSignal<string>;
  readonly name: InputSignal<string>;
  readonly ariaLabel: InputSignal<string>;
  readonly ariaDescribedby: InputSignal<string>;
  readonly dataCy: InputSignal<string>;
  readonly ignoredErrors: InputSignal<string[]>;
  readonly changed: OutputEmitterRef<string>;
  readonly keyDown: OutputEmitterRef<KeyboardEvent>;
  protected readonly resolvedId: Signal<string>;
  protected readonly helperId: Signal<string>;
  protected readonly errorId: Signal<string>;
  protected readonly resolvedAriaDescribedby: Signal<string | null>;
  protected get isDisabled(): boolean;
  protected get isRequired(): boolean;
  protected get hasError(): boolean;
  protected get errorKeys(): string[];
  protected handleInput(event: Event): void;
  protected handleKeyDown(event: KeyboardEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTextAreaComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyTextAreaComponent, "vt-text-area", never, {
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "helper": {
      "alias": "helper";
      "required": false;
      "isSignal": true;
    };
    "limitDescription": {
      "alias": "limitDescription";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "spellcheck": {
      "alias": "spellcheck";
      "required": false;
      "isSignal": true;
    };
    "minLength": {
      "alias": "minLength";
      "required": false;
      "isSignal": true;
    };
    "maxLength": {
      "alias": "maxLength";
      "required": false;
      "isSignal": true;
    };
    "id": {
      "alias": "id";
      "required": false;
      "isSignal": true;
    };
    "name": {
      "alias": "name";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "ariaDescribedby": {
      "alias": "ariaDescribedby";
      "required": false;
      "isSignal": true;
    };
    "dataCy": {
      "alias": "dataCy";
      "required": false;
      "isSignal": true;
    };
    "ignoredErrors": {
      "alias": "ignoredErrors";
      "required": false;
      "isSignal": true;
    };
  }, {
    "changed": "changed";
    "keyDown": "keyDown";
  }, never, never, true, never>;
}
export declare const VoteyTextVariants: readonly ["h1", "h2", "h3", "h4", "h5", "display-l", "body-2xl", "body-xl", "body-l", "body-l-semibold", "body-l-bold", "body", "body-s", "caption", "caption-extrabold", "caption-light", "caption-s", "micro", "action", "action-s", "column-header", "label", "field", "body-xl-light", "overline", "caption-s-bold", "body-bold", "body-semibold", "body-s-bold"];
export declare const VoteyTextColors: readonly ["primary", "secondary", "muted", "inverse", "accent", "error", "on-sidebar", "state-warning", "state-info", "eyebrow", "description"];
type VoteyTextVariant = (typeof VoteyTextVariants)[number];
type VoteyTextColor = (typeof VoteyTextColors)[number];
export declare class VoteyTextComponent {
  readonly content: InputSignal<string | number | null | undefined>;
  readonly variant: InputSignal<VoteyTextVariant>;
  readonly color: InputSignal<VoteyTextColor>;
  readonly uppercase: InputSignal<boolean>;
  readonly italic: InputSignal<boolean>;
  readonly wrap: InputSignal<boolean>;
  readonly maxLines: InputSignalWithTransform<number, unknown>;
  protected readonly lineClampEnabled: Signal<boolean>;
  protected readonly textClasses: Signal<string>;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTextComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyTextComponent, "vt-text", never, {
    "content": {
      "alias": "content";
      "required": true;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "color": {
      "alias": "color";
      "required": false;
      "isSignal": true;
    };
    "uppercase": {
      "alias": "uppercase";
      "required": false;
      "isSignal": true;
    };
    "italic": {
      "alias": "italic";
      "required": false;
      "isSignal": true;
    };
    "wrap": {
      "alias": "wrap";
      "required": false;
      "isSignal": true;
    };
    "maxLines": {
      "alias": "maxLines";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare const VoteyInputVariants: readonly ["boxed", "underline"];
export declare const VoteyInputTypeNames: {
  readonly text: "text";
  readonly email: "email";
  readonly password: "password";
  readonly search: "search";
  readonly tel: "tel";
  readonly url: "url";
  readonly number: "number";
};
export declare const VoteyInputModes: readonly ["none", "text", "decimal", "numeric", "tel", "search", "email", "url"];
type VoteyInputVariant = (typeof VoteyInputVariants)[number];
type VoteyInputType = (typeof VoteyInputTypeNames)[keyof typeof VoteyInputTypeNames];
type VoteyInputMode = (typeof VoteyInputModes)[number];
type VoteyInputTrimmer = (value: string) => string;
export declare const VoteyInputTypes: readonly VoteyInputType[];
export declare class VoteyInputComponent extends VoteyFormControlApplyDirective<string> {
  private readonly fallbackId;
  readonly variant: InputSignal<VoteyInputVariant>;
  readonly type: InputSignal<VoteyInputType>;
  readonly label: InputSignal<string>;
  readonly placeholder: InputSignal<string>;
  readonly helper: InputSignal<string>;
  readonly icon: InputSignal<VoteyIcon | "">;
  readonly disabled: InputSignalWithTransform<boolean, unknown>;
  readonly id: InputSignal<string>;
  readonly name: InputSignal<string>;
  readonly inputMode: InputSignal<VoteyInputMode | "">;
  readonly min: InputSignal<number | null>;
  readonly max: InputSignal<number | null>;
  readonly minLength: InputSignal<number | null>;
  readonly maxLength: InputSignal<number | null>;
  readonly pattern: InputSignal<string>;
  readonly trimmer: InputSignal<VoteyInputTrimmer | null>;
  readonly ariaLabel: InputSignal<string>;
  readonly ariaDescribedby: InputSignal<string>;
  readonly dataCy: InputSignal<string>;
  readonly ignoredErrors: InputSignal<string[]>;
  readonly showErrors: InputSignalWithTransform<boolean, unknown>;
  readonly keyDown: OutputEmitterRef<KeyboardEvent>;
  protected readonly resolvedId: Signal<string>;
  protected readonly helperId: Signal<string>;
  protected readonly errorId: Signal<string>;
  protected readonly resolvedAriaDescribedby: Signal<string | null>;
  protected get isDisabled(): boolean;
  protected get isRequired(): boolean;
  protected get hasError(): boolean;
  protected get hasValue(): boolean;
  protected get shouldShowHelper(): boolean;
  protected get showFormErrors(): boolean;
  protected get helperColor(): "error" | "muted";
  protected get errorKeys(): string[];
  protected handleBlur(): void;
  protected handleKeyDown(event: KeyboardEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyInputComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyInputComponent, "vt-input", never, {
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": true;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "helper": {
      "alias": "helper";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "id": {
      "alias": "id";
      "required": false;
      "isSignal": true;
    };
    "name": {
      "alias": "name";
      "required": false;
      "isSignal": true;
    };
    "inputMode": {
      "alias": "inputMode";
      "required": false;
      "isSignal": true;
    };
    "min": {
      "alias": "min";
      "required": false;
      "isSignal": true;
    };
    "max": {
      "alias": "max";
      "required": false;
      "isSignal": true;
    };
    "minLength": {
      "alias": "minLength";
      "required": false;
      "isSignal": true;
    };
    "maxLength": {
      "alias": "maxLength";
      "required": false;
      "isSignal": true;
    };
    "pattern": {
      "alias": "pattern";
      "required": false;
      "isSignal": true;
    };
    "trimmer": {
      "alias": "trimmer";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "ariaDescribedby": {
      "alias": "ariaDescribedby";
      "required": false;
      "isSignal": true;
    };
    "dataCy": {
      "alias": "dataCy";
      "required": false;
      "isSignal": true;
    };
    "ignoredErrors": {
      "alias": "ignoredErrors";
      "required": false;
      "isSignal": true;
    };
    "showErrors": {
      "alias": "showErrors";
      "required": false;
      "isSignal": true;
    };
  }, {
    "keyDown": "keyDown";
  }, never, ["[vtInputSuffix]"], true, never>;
}
declare class PickerDatepickerIntl extends MatDatepickerIntl {
  private readonly translator;
  constructor();
  refresh(): void;
  formatYearRangeLabel(start: string, end: string): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<PickerDatepickerIntl, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
declare const PICKER_ERRORS: readonly ["voteyPickerFormat", "voteyPickerDate", "voteyPickerTime", "voteyPickerRange", "voteyPickerPolicy", "voteyPickerConfig"];
type PickerError = Partial<Record<(typeof PICKER_ERRORS)[number], unknown>>;
declare abstract class PickerControl extends VoteyFormControlApplyDirective<string> implements OnInit, OnDestroy {
  private readonly changeDetector;
  protected readonly draft: WritableSignal<string>;
  protected readonly committed: WritableSignal<string | null>;
  protected readonly opened: WritableSignal<boolean>;
  private valueSubscription;
  private statusSubscription;
  private editing;
  private connectedControl;
  protected constructor(changeDetector: ChangeDetectorRef);
  set control(control: FormControl<string | null> | null | undefined);
  ngOnInit(): void;
  ngOnDestroy(): void;
  protected abstract formatCommitted(value: string | null): string;
  protected abstract validateCommitted(value: string | null): PickerError | null;
  protected abstract commitDraft(value: string): {
    value: string | null;
    error: PickerError | null;
  };
  protected get isDisabled(): boolean;
  protected get hasError(): boolean;
  protected get errorKeys(): string[];
  protected updateDraft(event: Event): void;
  protected finishDraft(): void;
  protected setCommitted(value: string | null): void;
  protected refreshValidation(): void;
  protected refreshDisplay(): void;
  protected showDraftError(error: PickerError): void;
  private connectControl;
  private applyPickerError;
  static ɵfac: i0.ɵɵFactoryDeclaration<PickerControl, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<PickerControl, never, never, {
    "control": {
      "alias": "control";
      "required": false;
    };
  }, {}, never, never, true, never>;
}
interface PickerDateParts {
  readonly year: number;
  readonly month: number;
  readonly day: number;
}
type PickerTimeEntryPolicy = "allowManual" | "listOnly";
type PickerMode = "Date" | "DateTime";
export declare const VoteyDatePickerModes: readonly ["Date", "DateTime"];
export declare class VoteyDatePickerComponent extends PickerControl {
  private readonly dateAdapter;
  private readonly datepickerIntl;
  private readonly translator;
  private readonly defaultLocale;
  readonly label: InputSignal<string>;
  readonly disabled: InputSignalWithTransform<boolean, unknown>;
  readonly mode: InputSignal<PickerMode>;
  readonly deferDateTimeCommit: InputSignalWithTransform<boolean, unknown>;
  readonly min: InputSignal<string | null>;
  readonly max: InputSignal<string | null>;
  readonly locale: InputSignal<string>;
  readonly stepMinutes: InputSignal<number>;
  readonly timeEntryPolicy: InputSignal<PickerTimeEntryPolicy>;
  private readonly fallbackId;
  private readonly field;
  private readonly calendar;
  private readonly menu;
  protected readonly active: WritableSignal<PickerDateParts>;
  protected readonly resolvedLocale: Signal<string>;
  protected readonly timeOpened: WritableSignal<boolean>;
  protected readonly pendingDay: WritableSignal<PickerDateParts | null>;
  protected readonly startAt: Signal<Date>;
  protected readonly selected: Signal<PickerDateParts | null>;
  protected readonly minDay: Signal<PickerDateParts | null>;
  protected readonly maxDay: Signal<PickerDateParts | null>;
  protected readonly selectedDate: Signal<Date | null>;
  protected readonly minDate: Signal<Date | null>;
  protected readonly maxDate: Signal<Date | null>;
  protected readonly timeItems: Signal<readonly VoteyMenuItem[]>;
  protected readonly selectedTime: Signal<string | null>;
  protected readonly positions: ConnectedPosition[];
  protected readonly dayAllowed: (day: PickerDateParts) => boolean;
  protected readonly calendarDateFilter: Signal<(date: Date) => boolean>;
  constructor(changeDetector: ChangeDetectorRef, dateAdapter: DateAdapter<Date>, datepickerIntl: PickerDatepickerIntl);
  protected get isDisabled(): boolean;
  protected get isRequired(): boolean;
  protected get inputId(): string;
  protected get expectedFormat(): string;
  protected readonly displayValue: (value: string | null) => string;
  protected formatCommitted(value: string | null): string;
  protected validateCommitted(value: string | null): PickerError | null;
  protected commitDraft(value: string): {
    value: string | null;
    error: PickerError | null;
  };
  protected open(): void;
  protected close(): void;
  protected handleOverlayKeydown(event: KeyboardEvent): void;
  protected toggleTime(): void;
  protected chooseDay(date: Date | null): void;
  protected chooseTime(item: VoteyMenuItem): void;
  protected clear(): void;
  private configurationError;
  private parseSuggestion;
  private toLocalDate;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyDatePickerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyDatePickerComponent, "vt-date-picker", never, {
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "mode": {
      "alias": "mode";
      "required": false;
      "isSignal": true;
    };
    "deferDateTimeCommit": {
      "alias": "deferDateTimeCommit";
      "required": false;
      "isSignal": true;
    };
    "min": {
      "alias": "min";
      "required": false;
      "isSignal": true;
    };
    "max": {
      "alias": "max";
      "required": false;
      "isSignal": true;
    };
    "locale": {
      "alias": "locale";
      "required": false;
      "isSignal": true;
    };
    "stepMinutes": {
      "alias": "stepMinutes";
      "required": false;
      "isSignal": true;
    };
    "timeEntryPolicy": {
      "alias": "timeEntryPolicy";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare const VoteyTimeEntryPolicies: readonly ["allowManual", "listOnly"];
export declare class VoteyTimePickerComponent extends PickerControl {
  private readonly translator;
  readonly label: InputSignal<string>;
  readonly disabled: InputSignalWithTransform<boolean, unknown>;
  readonly stepMinutes: InputSignal<number>;
  readonly timeEntryPolicy: InputSignal<PickerTimeEntryPolicy>;
  readonly min: InputSignal<string | null>;
  readonly max: InputSignal<string | null>;
  private readonly fallbackId;
  private readonly field;
  private readonly menu;
  protected readonly timeItems: Signal<readonly VoteyMenuItem[]>;
  protected readonly positions: ConnectedPosition[];
  constructor(changeDetector: ChangeDetectorRef);
  protected get isDisabled(): boolean;
  protected get isRequired(): boolean;
  protected get inputId(): string;
  protected get expectedFormat(): string;
  protected readonly displayValue: (value: string | null) => string;
  protected formatCommitted(value: string | null): string;
  protected validateCommitted(value: string | null): PickerError | null;
  protected commitDraft(value: string): {
    value: string | null;
    error: PickerError | null;
  };
  protected open(): void;
  protected close(): void;
  protected handleOverlayKeydown(event: KeyboardEvent): void;
  protected chooseTime(item: VoteyMenuItem): void;
  protected clear(): void;
  private configurationError;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTimePickerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyTimePickerComponent, "vt-time-picker", never, {
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "stepMinutes": {
      "alias": "stepMinutes";
      "required": false;
      "isSignal": true;
    };
    "timeEntryPolicy": {
      "alias": "timeEntryPolicy";
      "required": false;
      "isSignal": true;
    };
    "min": {
      "alias": "min";
      "required": false;
      "isSignal": true;
    };
    "max": {
      "alias": "max";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Coordinates document transitions, including those created by the consumer router. */
export declare class VoteyViewTransitionService {
  private active;
  private cleanup;
  adopt(transition: ViewTransition, cleanup: () => void): void;
  cancel(): void;
  private release;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyViewTransitionService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
type VoteyTableKey = string | number;
export declare const VoteyTableHeaderVariants: readonly ["standard", "heavy"];
type VoteyTableHeaderVariant = (typeof VoteyTableHeaderVariants)[number];
type VoteyTableValue = string | number | boolean | null | undefined;
type VoteyTablePaginationMode = "none" | "local" | "remote";
type VoteyTableSearchMode = "none" | "local" | "remote";
type VoteyTableFilters = Readonly<Record<string, unknown>>;
interface VoteyTableRowConfig {
  tone?: "default" | "accent" | "error";
  tooltip?: string;
  attributes?: Readonly<Record<`data-${string}`, string | number | null>>;
  groupAttributes?: Readonly<Record<`data-${string}`, string | number | null>>;
}
interface VoteyTableColumnOptions {
  id: string;
  header: string;
  headerTooltip?: string;
  width?: number;
  align?: "left" | "center" | "right";
  searchable?: boolean;
  role?: "data" | "actions";
}
type VoteyTableColumn<T> = VoteyTableColumnOptions & ({
  field: Extract<keyof T, string>;
  value?: never;
} | {
  value: (row: T) => VoteyTableValue;
  field?: never;
});
interface VoteyTableQuery {
  page: number;
  size: number;
  search: string;
  filters: VoteyTableFilters;
}
interface VoteyTableCellContext<T> {
  $implicit: T;
  column: VoteyTableColumn<T>;
  value: VoteyTableValue;
  index: number;
  parent: T | null;
  childIndex: number | null;
}
interface VoteyTableReorderEvent<T> {
  row: T;
  rows: readonly T[];
  previousIndex: number;
  currentIndex: number;
}
interface VoteyTableSelectionContext {
  $implicit: readonly VoteyTableKey[];
}
interface TableRowView<T> {
  key: VoteyTableKey | object;
  row: T;
  config: VoteyTableRowConfig;
  control: FormControl<boolean | null>;
  cells: readonly VoteyTableCellContext<T>[];
  related: readonly {
    key: VoteyTableKey | object;
    cells: readonly VoteyTableCellContext<T>[];
    row: T;
    config: VoteyTableRowConfig;
  }[];
}
interface TableColumnView<T> {
  definition: VoteyTableColumn<T>;
  template: TemplateRef<VoteyTableCellContext<T>> | null;
}
export declare class VoteyTableComponent<T> implements OnInit, OnDestroy {
  readonly rows: InputSignal<readonly T[]>;
  readonly columns: InputSignal<readonly VoteyTableColumn<T>[]>;
  readonly fillContainer: InputSignal<boolean>;
  readonly autoColumns: InputSignal<boolean>;
  readonly excludedColumns: InputSignal<readonly string[]>;
  readonly headersPrefix: InputSignal<string>;
  readonly rowKey: InputSignal<((row: T) => VoteyTableKey) | undefined>;
  readonly label: InputSignal<string>;
  readonly headerVariant: InputSignal<VoteyTableHeaderVariant>;
  readonly selectable: InputSignal<boolean>;
  readonly relatedRows: InputSignal<((row: T) => readonly T[]) | undefined>;
  readonly rowConfig: InputSignal<((row: T) => VoteyTableRowConfig) | undefined>;
  readonly rowKeyboardActivation: InputSignal<boolean>;
  readonly selectionDataCy: InputSignal<string>;
  readonly selectAllDataCy: InputSignal<string>;
  readonly reorderDataCy: InputSignal<string>;
  readonly reorderable: InputSignal<boolean>;
  readonly rowReorder: OutputEmitterRef<VoteyTableReorderEvent<T>>;
  readonly selectedKeys: ModelSignal<readonly VoteyTableKey[]>;
  readonly pagination: InputSignal<VoteyTablePaginationMode>;
  readonly page: InputSignal<number>;
  readonly size: InputSignal<number>;
  readonly totalElements: InputSignal<number>;
  readonly pageSizeOptions: InputSignal<readonly number[]>;
  readonly loading: InputSignal<boolean>;
  readonly error: InputSignal<boolean>;
  readonly disabled: InputSignal<boolean>;
  readonly searchMode: InputSignal<VoteyTableSearchMode>;
  readonly search: InputSignal<string>;
  readonly filters: InputSignal<VoteyTableFilters>;
  readonly emptyText: InputSignal<string>;
  readonly noResultsText: InputSignal<string>;
  readonly errorText: InputSignal<string>;
  readonly selectionActions: InputSignal<TemplateRef<VoteyTableSelectionContext> | null>;
  readonly queryChange: OutputEmitterRef<VoteyTableQuery>;
  readonly filtersCancelled: OutputEmitterRef<VoteyTableFilters>;
  readonly retry: OutputEmitterRef<void>;
  readonly rowClick: OutputEmitterRef<T>;
  protected readonly searchControl: FormControl<string | null>;
  protected readonly selectAllControl: FormControl<boolean | null>;
  private readonly appliedSearch;
  private readonly appliedFilters;
  private readonly dialog;
  private readonly translator;
  private readonly destroyRef;
  private readonly confirmation;
  private readonly cellTemplates;
  private anchor;
  private shiftSelection;
  private activeDialog;
  private dragRows;
  protected readonly confirming: WritableSignal<boolean>;
  private readonly columnKeys;
  protected readonly resolvedColumns: Signal<readonly VoteyTableColumn<T>[]>;
  protected readonly blocked: Signal<boolean>;
  protected readonly filteredRows: Signal<readonly T[]>;
  private readonly localPagination;
  private readonly localPage;
  private readonly localSize;
  protected readonly effectiveSize: Signal<number>;
  protected readonly effectivePage: Signal<number>;
  protected readonly resultCount: Signal<number>;
  protected readonly visibleRows: Signal<readonly T[]>;
  protected readonly hasQuery: Signal<boolean>;
  private readonly selectedKeySet;
  private readonly visibleSelectionKeys;
  protected readonly allSelected: Signal<boolean>;
  protected readonly someSelected: Signal<boolean>;
  protected readonly skeletonRows: Signal<readonly number[]>;
  protected readonly columnCount: Signal<number>;
  protected readonly tableWidth: Signal<number>;
  protected readonly viewColumns: Signal<readonly TableColumnView<T>[]>;
  private readonly selectionControls;
  private readonly baseRowViews;
  private readonly rowViews;
  protected readonly viewRows: Signal<readonly (TableRowView<T> & {
    selected: boolean;
  })[]>;
  constructor();
  ngOnInit(): void;
  ngOnDestroy(): void;
  nextCell(context: VoteyTableCellContext<T>): VoteyTableCellContext<T> | null;
  protected reorder(event: CdkDragDrop<readonly T[]>): void;
  protected moveRow(index: number, offset: number, event: Event): void;
  private emitReorder;
  protected beginReorder(): void;
  requestFilters(filters: VoteyTableFilters): Promise<boolean>;
  protected submitSearch(clear?: boolean): Promise<void>;
  protected rememberSelection(event: MouseEvent): void;
  protected selectRow(index: number, checked: boolean): void;
  protected selectAll(checked: boolean): void;
  protected paginate(event: PaginationEvent): void;
  protected activateRow(row: T, event: Event): void;
  protected closeConfirmation(accepted: boolean): void;
  private rowControl;
  private resolveRowKey;
  private selectionKey;
  private synchronizeQueryInputs;
  private synchronizeSelectionControls;
  private observeTableContext;
  private observeSearchTerms;
  private updateQuery;
  private emitQuery;
  private confirmSelectionReset;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTableComponent<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyTableComponent<any>, "vt-table", never, {
    "rows": {
      "alias": "rows";
      "required": true;
      "isSignal": true;
    };
    "columns": {
      "alias": "columns";
      "required": false;
      "isSignal": true;
    };
    "fillContainer": {
      "alias": "fillContainer";
      "required": false;
      "isSignal": true;
    };
    "autoColumns": {
      "alias": "autoColumns";
      "required": false;
      "isSignal": true;
    };
    "excludedColumns": {
      "alias": "excludedColumns";
      "required": false;
      "isSignal": true;
    };
    "headersPrefix": {
      "alias": "headersPrefix";
      "required": false;
      "isSignal": true;
    };
    "rowKey": {
      "alias": "rowKey";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": true;
      "isSignal": true;
    };
    "headerVariant": {
      "alias": "headerVariant";
      "required": false;
      "isSignal": true;
    };
    "selectable": {
      "alias": "selectable";
      "required": false;
      "isSignal": true;
    };
    "relatedRows": {
      "alias": "relatedRows";
      "required": false;
      "isSignal": true;
    };
    "rowConfig": {
      "alias": "rowConfig";
      "required": false;
      "isSignal": true;
    };
    "rowKeyboardActivation": {
      "alias": "rowKeyboardActivation";
      "required": false;
      "isSignal": true;
    };
    "selectionDataCy": {
      "alias": "selectionDataCy";
      "required": false;
      "isSignal": true;
    };
    "selectAllDataCy": {
      "alias": "selectAllDataCy";
      "required": false;
      "isSignal": true;
    };
    "reorderDataCy": {
      "alias": "reorderDataCy";
      "required": false;
      "isSignal": true;
    };
    "reorderable": {
      "alias": "reorderable";
      "required": false;
      "isSignal": true;
    };
    "selectedKeys": {
      "alias": "selectedKeys";
      "required": false;
      "isSignal": true;
    };
    "pagination": {
      "alias": "pagination";
      "required": false;
      "isSignal": true;
    };
    "page": {
      "alias": "page";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "totalElements": {
      "alias": "totalElements";
      "required": false;
      "isSignal": true;
    };
    "pageSizeOptions": {
      "alias": "pageSizeOptions";
      "required": false;
      "isSignal": true;
    };
    "loading": {
      "alias": "loading";
      "required": false;
      "isSignal": true;
    };
    "error": {
      "alias": "error";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "searchMode": {
      "alias": "searchMode";
      "required": false;
      "isSignal": true;
    };
    "search": {
      "alias": "search";
      "required": false;
      "isSignal": true;
    };
    "filters": {
      "alias": "filters";
      "required": false;
      "isSignal": true;
    };
    "emptyText": {
      "alias": "emptyText";
      "required": false;
      "isSignal": true;
    };
    "noResultsText": {
      "alias": "noResultsText";
      "required": false;
      "isSignal": true;
    };
    "errorText": {
      "alias": "errorText";
      "required": false;
      "isSignal": true;
    };
    "selectionActions": {
      "alias": "selectionActions";
      "required": false;
      "isSignal": true;
    };
  }, {
    "rowReorder": "rowReorder";
    "selectedKeys": "selectedKeysChange";
    "queryChange": "queryChange";
    "filtersCancelled": "filtersCancelled";
    "retry": "retry";
    "rowClick": "rowClick";
  }, ["cellTemplates"], ["[vtTableToolbar]"], true, never>;
}
export declare class VoteyTableCellDirective<T = unknown> {
  readonly vtTableCell: InputSignal<string>;
  readonly vtTableCellOf: InputSignal<VoteyTableComponent<T> | null>;
  readonly template: TemplateRef<VoteyTableCellContext<T>>;
  static ngTemplateContextGuard<T>(_directive: VoteyTableCellDirective<T>, context: unknown): context is VoteyTableCellContext<T>;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyTableCellDirective<any>, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<VoteyTableCellDirective<any>, "ng-template[vtTableCell]", never, {
    "vtTableCell": {
      "alias": "vtTableCell";
      "required": false;
      "isSignal": true;
    };
    "vtTableCellOf": {
      "alias": "vtTableCellOf";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class VoteySearchComponent extends VoteyFormControlApplyDirective<string> implements OnInit, OnDestroy {
  readonly label: InputSignal<string>;
  readonly placeholder: InputSignal<string>;
  readonly ariaLabel: InputSignal<string>;
  readonly searchLabel: InputSignal<string>;
  readonly clearLabel: InputSignal<string>;
  readonly disabled: InputSignal<boolean>;
  readonly id: InputSignal<string>;
  readonly name: InputSignal<string>;
  readonly dataCy: InputSignal<string>;
  readonly searched: OutputEmitterRef<string>;
  readonly cleared: OutputEmitterRef<void>;
  private readonly changeDetector;
  private controlSubscription;
  private initialized;
  set control(control: FormControl<string | null> | null | undefined);
  protected get hasValue(): boolean;
  protected get isDisabled(): boolean;
  ngOnInit(): void;
  ngOnDestroy(): void;
  protected submit(): void;
  protected clear(): void;
  protected keyDown(event: KeyboardEvent): void;
  private observeControl;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteySearchComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteySearchComponent, "vt-search", never, {
    "label": {
      "alias": "label";
      "required": true;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "ariaLabel": {
      "alias": "ariaLabel";
      "required": false;
      "isSignal": true;
    };
    "searchLabel": {
      "alias": "searchLabel";
      "required": false;
      "isSignal": true;
    };
    "clearLabel": {
      "alias": "clearLabel";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "id": {
      "alias": "id";
      "required": false;
      "isSignal": true;
    };
    "name": {
      "alias": "name";
      "required": false;
      "isSignal": true;
    };
    "dataCy": {
      "alias": "dataCy";
      "required": false;
      "isSignal": true;
    };
    "control": {
      "alias": "control";
      "required": false;
    };
  }, {
    "searched": "searched";
    "cleared": "cleared";
  }, never, never, true, never>;
}
type VoteyModalCallback<TResult = unknown> = (modal: VoteyModalRef<TResult>) => void | Observable<unknown> | Promise<unknown>;
interface VoteyModalActions<TResult = unknown> {
  confirmText?: string;
  confirmDataCy?: string;
  onConfirm?: VoteyModalCallback<TResult>;
  confirmVariant?: VoteyButtonVariant;
  confirmDisabled?: boolean | Signal<boolean>;
  cancelText?: string;
  cancelDataCy?: string;
  onCancel?: VoteyModalCallback<TResult>;
  thirdActionText?: string;
  thirdActionDataCy?: string;
  onThirdAction?: VoteyModalCallback<TResult>;
  hideModalActions?: boolean;
  busyText?: string;
  busy?: Signal<boolean>;
}
export declare const VoteyModalSizes: readonly ["small", "standard", "wide"];
type VoteyModalSize = (typeof VoteyModalSizes)[number];
export declare const VoteyModalCloseReasons: readonly ["action", "cancel", "close-button", "backdrop", "escape", "navigation"];
type VoteyModalCloseReason = (typeof VoteyModalCloseReasons)[number];
interface VoteyModalResult<TResult> {
  readonly reason: VoteyModalCloseReason;
  readonly value: TResult | undefined;
}
/** @internal Kontrakt komunikacji wewnątrz DS; nie używać w aplikacjach konsumenckich. */
interface ModalController<TResult> {
  readonly busy: Signal<boolean>;
  readonly closing: Signal<boolean>;
  close(value?: TResult, reason?: VoteyModalCloseReason): Promise<boolean>;
  setBusy(busy: boolean): void;
  updateActions(actions: Partial<VoteyModalActions<TResult>>): void;
}
export declare class VoteyModalRef<TResult = unknown> {
  private readonly result;
  private controller;
  readonly closed: Observable<VoteyModalResult<TResult>>;
  readonly id: string;
  constructor(id: string);
  get busy(): Signal<boolean>;
  get closing(): Signal<boolean>;
  close(value?: TResult, reason?: VoteyModalCloseReason): Promise<boolean>;
  setBusy(busy: boolean): void;
  updateActions(actions: Partial<VoteyModalActions<TResult>>): void;
  /**
   * @internal Wyłącznie do współpracy klas wewnątrz Design Systemu.
   * Aplikacje konsumujące Design System nie mogą korzystać z tej metody.
   */
  connect(controller: ModalController<TResult>): void;
  /**
   * @internal Wyłącznie do współpracy klas wewnątrz Design Systemu.
   * Aplikacje konsumujące Design System nie mogą korzystać z tej metody.
   */
  finish(result: VoteyModalResult<TResult>): void;
}
interface VoteyModalConfig<TData = unknown, TResult = unknown> extends VoteyModalActions<TResult> {
  title: string;
  dataCy?: string;
  description?: string;
  message?: string;
  closeLabel?: string;
  size?: VoteyModalSize;
  id?: string;
  data?: TData;
  showCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  closeOnNavigation?: boolean;
  autoFocus?: "dialog" | "first-tabbable" | "first-heading";
  restoreFocus?: boolean;
  injector?: Injector;
  viewContainerRef?: ViewContainerRef;
  beforeClose?: (result: VoteyModalResult<TResult>) => boolean | Promise<boolean>;
}
interface VoteyModalTemplateContext<TData = unknown, TResult = unknown> {
  $implicit: TData | undefined;
  modal: VoteyModalRef<TResult>;
}
export declare const VOTEY_MODAL_DATA: InjectionToken<unknown>;
interface ModalData {
  config: VoteyModalConfig;
  content: Type<unknown> | TemplateRef<VoteyModalTemplateContext> | null;
}
export declare class VoteyModalComponent implements OnDestroy {
  protected readonly data: ModalData;
  protected readonly ref: VoteyModalRef;
  protected readonly injector: Injector;
  private readonly dialogRef;
  private readonly errorHandler;
  private readonly manualBusy;
  private readonly callbackPending;
  private readonly closePending;
  protected readonly actions: WritableSignal<VoteyModalActions>;
  private finished;
  private invokingAction;
  private readonly destroyRef;
  private acceptedResult;
  private readonly requestBusy;
  readonly closing: Signal<boolean>;
  readonly busy: Signal<boolean>;
  protected readonly blocked: Signal<boolean>;
  protected readonly confirmDisabled: Signal<boolean>;
  protected readonly hasThirdAction: Signal<boolean>;
  protected readonly hasActions: Signal<boolean>;
  protected readonly template: TemplateRef<VoteyModalTemplateContext> | null;
  protected readonly component: Type<unknown> | null;
  protected readonly context: VoteyModalTemplateContext;
  constructor();
  setBusy(busy: boolean): void;
  updateActions(actions: Partial<VoteyModalActions>): void;
  close(value?: unknown, reason?: VoteyModalCloseReason): Promise<boolean>;
  protected confirm(): void;
  protected cancel(): void;
  protected thirdAction(): void;
  private runAction;
  ngOnDestroy(): void;
  /**
   * @internal Wyłącznie do współpracy klas wewnątrz Design Systemu.
   * Aplikacje konsumujące Design System nie mogą korzystać z tej metody.
   */
  finish(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyModalComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoteyModalComponent, "vt-modal", never, {}, {}, never, never, true, never>;
}
export declare class VoteyModalService {
  private readonly dialog;
  private readonly translator;
  private readonly location;
  private readonly refs;
  open<TData = unknown, TResult = unknown>(content: Type<unknown> | TemplateRef<VoteyModalTemplateContext<TData, TResult>> | null, config: VoteyModalConfig<TData, TResult>): VoteyModalRef<TResult>;
  confirm<TResult = boolean>(config: VoteyModalConfig<unknown, TResult>): VoteyModalRef<TResult>;
  getById(id: string): VoteyModalRef<unknown> | undefined;
  static ɵfac: i0.ɵɵFactoryDeclaration<VoteyModalService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export type { PaginatedList, PaginationEvent, PickerMode, PickerTimeEntryPolicy, VoteyButtonAriaHasPopup, VoteyButtonSize, VoteyButtonType, VoteyButtonVariant, VoteyCheckboxLabelPosition, VoteyDevice, VoteyDeviceDimensions, VoteyDeviceOrientation, VoteyFilePickerFile, VoteyFilePickerFileState, VoteyFilePickerRejection, VoteyFilePickerValidationError, VoteyFilePickerValidationErrorKeys, VoteyFilePickerVariant, VoteyGridConfig, VoteyHelpPopoverContent, VoteyHelpPopoverSection, VoteyIcon, VoteyIllustration, VoteyInfoTileItem, VoteyInfoTileState, VoteyInputMode, VoteyInputTrimmer, VoteyInputType, VoteyInputVariant, VoteyMenuItem, VoteyModalActions, VoteyModalCallback, VoteyModalCloseReason, VoteyModalConfig, VoteyModalResult, VoteyModalSize, VoteyModalTemplateContext, VoteyMultiSelectItem, VoteyPaginationEvent, VoteyPopoverContentContext, VoteyPopoverPlacement, VoteyRadioButtonLabelPosition, VoteySelectPanelPosition, VoteySelectSearchFn, VoteySelectVariant, VoteySvgRegistryConfig, VoteySvgRegistryEntry, VoteyTabContentContext, VoteyTabItem, VoteyTableCellContext, VoteyTableColumn, VoteyTableFilters, VoteyTableHeaderVariant, VoteyTableKey, VoteyTablePaginationMode, VoteyTableQuery, VoteyTableReorderEvent, VoteyTableRowConfig, VoteyTableSearchMode, VoteyTableSelectionContext, VoteyTableValue, VoteyTextColor, VoteyTextVariant, VoteyTranslationParams, VoteyTranslator, VtOption, VtRadioOption };