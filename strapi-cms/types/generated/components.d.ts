import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAmenityItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_amenity_items';
  info: {
    description: 'Amenity name with associated icon';
    displayName: 'Amenity Item';
    icon: 'apps';
  };
  attributes: {
    icon: Schema.Attribute.String;
    iconFile: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedDeveloperInfo extends Struct.ComponentSchema {
  collectionName: 'components_shared_developer_infos';
  info: {
    description: 'Developer contact details';
    displayName: 'Developer Info';
  };
  attributes: {
    address: Schema.Attribute.Text & Schema.Attribute.Required;
    email: Schema.Attribute.Email & Schema.Attribute.Required;
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    reraNumber: Schema.Attribute.String & Schema.Attribute.Required;
    telephone: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedDropdownOption extends Struct.ComponentSchema {
  collectionName: 'components_shared_dropdown_options';
  info: {
    description: 'Option for select dropdown';
    displayName: 'Dropdown Option';
  };
  attributes: {
    isDefault: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedEoiFormContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_eoi_form_contents';
  info: {
    description: 'Expression of Interest form content and settings';
    displayName: 'EOI Form Content';
    icon: 'file';
  };
  attributes: {
    depositAmount: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'AED 50,000 (Fifty Thousand Dirhams)'>;
    depositDescription: Schema.Attribute.Text;
    developerInfo: Schema.Attribute.Component<'shared.developer-info', false>;
    downPaymentOptions: Schema.Attribute.Component<
      'shared.dropdown-option',
      true
    >;
    eoiSteps: Schema.Attribute.Component<'shared.eoi-step', true>;
    formSections: Schema.Attribute.Component<'shared.form-section', true>;
    processDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    refundNote: Schema.Attribute.Text & Schema.Attribute.Required;
    salesManagers: Schema.Attribute.Component<'shared.sales-manager', true>;
    sectionTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Expression of Interest Form'>;
    termsAndConditions: Schema.Attribute.RichText & Schema.Attribute.Required;
    unitAllocationNote: Schema.Attribute.Text & Schema.Attribute.Required;
    unitNumberOptions: Schema.Attribute.Component<
      'shared.dropdown-option',
      true
    >;
  };
}

export interface SharedEoiStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_eoi_steps';
  info: {
    description: 'Step shown in EOI process';
    displayName: 'EOI Step';
  };
  attributes: {
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    step: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedFloorPlanTab extends Struct.ComponentSchema {
  collectionName: 'components_shared_floor_plan_tabs';
  info: {
    description: 'Floor plan tab with label, images and size details';
    displayName: 'Floor Plan Tab';
    icon: 'layout';
  };
  attributes: {
    area: Schema.Attribute.String;
    floorPlanImages: Schema.Attribute.Media<'images', true>;
    images: Schema.Attribute.JSON;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    typeName: Schema.Attribute.String;
  };
}

export interface SharedFormSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_form_sections';
  info: {
    description: 'EOI form section metadata';
    displayName: 'Form Section';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      ['user', 'building', 'dollar', 'users', 'briefcase', 'file']
    > &
      Schema.Attribute.DefaultTo<'user'>;
    isOptional: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedGalleryImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_gallery_images';
  info: {
    description: 'Image with alt text for gallery/visual tour';
    displayName: 'Gallery Image';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String & Schema.Attribute.Required;
    category: Schema.Attribute.String;
    description: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    src: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedHeroContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_contents';
  info: {
    description: 'Hero section content for landing pages';
    displayName: 'Hero Content';
    icon: 'star';
  };
  attributes: {
    buttonText: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Express Interest'>;
    description: Schema.Attribute.Text;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    tagline: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Luxury Living Experience'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Treppan Living Prive'>;
  };
}

export interface SharedLocationItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_location_items';
  info: {
    description: 'Location point with name, time, distance and icon';
    displayName: 'Location Item';
    icon: 'pinMap';
  };
  attributes: {
    category: Schema.Attribute.Enumeration<
      ['landmark', 'amenity', 'transport']
    > &
      Schema.Attribute.DefaultTo<'landmark'>;
    distance: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    iconFile: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    time: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedOverviewContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_overview_contents';
  info: {
    description: 'Overview section content with unit details';
    displayName: 'Overview Content';
    icon: 'home';
  };
  attributes: {
    projectName: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Treppan Living Prive'>;
    sectionTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Luxury Residences'>;
    totalUnits: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<65>;
    totalUnitsLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Total Available'>;
    units: Schema.Attribute.Component<'shared.unit-item', true>;
  };
}

export interface SharedSalesManager extends Struct.ComponentSchema {
  collectionName: 'components_shared_sales_managers';
  info: {
    description: 'Sales manager options';
    displayName: 'Sales Manager';
  };
  attributes: {
    email: Schema.Attribute.Email;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    phone: Schema.Attribute.String;
  };
}

export interface SharedServiceItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_service_items';
  info: {
    description: 'Service with icon name and title';
    displayName: 'Service Item';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.String;
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStatItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat_items';
  info: {
    description: 'Stat with value and label';
    displayName: 'Stat Item';
    icon: 'hashtag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStickyFooterItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_sticky_footer_items';
  info: {
    description: 'Sticky footer item with 2 text parts';
    displayName: 'Sticky Footer Item';
    icon: 'apps';
  };
  attributes: {
    line1: Schema.Attribute.String & Schema.Attribute.Required;
    line2: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTowerFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_tower_features';
  info: {
    description: 'Feature item for Treppan Tower overview';
    displayName: 'Tower Feature';
  };
  attributes: {
    desc: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      [
        'Sparkles',
        'Waves',
        'TreePalm',
        'Droplets',
        'Wind',
        'Brain',
        'Zap',
        'Home',
      ]
    > &
      Schema.Attribute.DefaultTo<'Sparkles'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTowerHeroContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_tower_hero_contents';
  info: {
    description: 'Hero section content for Treppan Tower';
    displayName: 'Tower Hero Content';
    icon: 'star';
  };
  attributes: {
    backgroundImage: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/treppantower-hero-banner.jpg'>;
    backgroundImageFile: Schema.Attribute.Media<'images'>;
    brochurePdf: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/Treppan-Tower-Brochure.pdf'>;
    brochurePdfFile: Schema.Attribute.Media<'files' | 'images'>;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    subtitle: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Treppan Tower'>;
  };
}

export interface SharedTowerOverviewContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_tower_overview_contents';
  info: {
    description: 'Overview section content for Treppan Tower';
    displayName: 'Tower Overview Content';
    icon: 'information';
  };
  attributes: {
    brochurePdf: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/Treppan-Tower-Brochure.pdf'>;
    brochurePdfFile: Schema.Attribute.Media<'files' | 'images'>;
    descriptionCard1: Schema.Attribute.Text;
    descriptionCard2: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'shared.tower-feature', true>;
    featuresTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Experience Exceptional Living'>;
    heroImage: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/treppan-tower-overview.webp'>;
    heroImageFile: Schema.Attribute.Media<'images'>;
    paymentPlanEyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Flexible Payment'>;
    paymentPlanFirstLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'During Construction'>;
    paymentPlanFirstValue: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'60'>;
    paymentPlanSecondLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Post Handover'>;
    paymentPlanSecondValue: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'40'>;
    paymentPlanTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'60/40 Post Handover Plan'>;
    priceCaption: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Premium Residences'>;
    sectionTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'A Haven of Curated Urban Living'>;
    startingFromLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Starting From'>;
    startingPrice: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'AED 1.15M'>;
    startingPriceGlobal: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'$ 313K'>;
    welcomeLine1: Schema.Attribute.Text;
    welcomeLine2: Schema.Attribute.Text;
  };
}

export interface SharedUnitItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_unit_items';
  info: {
    description: 'Available unit details';
    displayName: 'Unit Item';
  };
  attributes: {
    count: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<0>;
    price: Schema.Attribute.String;
    size: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.amenity-item': SharedAmenityItem;
      'shared.developer-info': SharedDeveloperInfo;
      'shared.dropdown-option': SharedDropdownOption;
      'shared.eoi-form-content': SharedEoiFormContent;
      'shared.eoi-step': SharedEoiStep;
      'shared.floor-plan-tab': SharedFloorPlanTab;
      'shared.form-section': SharedFormSection;
      'shared.gallery-image': SharedGalleryImage;
      'shared.hero-content': SharedHeroContent;
      'shared.location-item': SharedLocationItem;
      'shared.overview-content': SharedOverviewContent;
      'shared.sales-manager': SharedSalesManager;
      'shared.service-item': SharedServiceItem;
      'shared.stat-item': SharedStatItem;
      'shared.sticky-footer-item': SharedStickyFooterItem;
      'shared.tower-feature': SharedTowerFeature;
      'shared.tower-hero-content': SharedTowerHeroContent;
      'shared.tower-overview-content': SharedTowerOverviewContent;
      'shared.unit-item': SharedUnitItem;
    }
  }
}
