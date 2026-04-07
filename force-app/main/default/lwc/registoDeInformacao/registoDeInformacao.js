/**
 * @description       :
 * @author            : Joâo Costa LOBA.cx
 * @group             :
 * @last modified on  : 2024-11-12
 * @last modified by  : samuelalves@loba.com
**/
import { LightningElement, track } from 'lwc';
import { loadStyle } from 'lightning/platformResourceLoader';
import FERNETO_RESOURCES from '@salesforce/resourceUrl/RegistoInformacao';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getLastActiveCampaign from '@salesforce/apex/RegistoDeInformacaoController.getLastActiveCampaign';
import getPickListValuesIntoList from '@salesforce/apex/RegistoDeInformacaoController.getPickListValuesIntoList';
import getPickListValuesIntoListWithLabels  from '@salesforce/apex/RegistoDeInformacaoController.getPickListValuesIntoListWithLabels';
import findAccounts from '@salesforce/apex/RegistoDeInformacaoController.findAccounts';
import findAccountsContacts from '@salesforce/apex/RegistoDeInformacaoController.findContacts';
import getAccountContacts from '@salesforce/apex/RegistoDeInformacaoController.getAccountContacts';
import createNewLead from '@salesforce/apex/RegistoDeInformacaoController.createNewLead';
import updateContacts from '@salesforce/apex/RegistoDeInformacaoController.updateContacts';
import updateAccount from '@salesforce/apex/RegistoDeInformacaoController.updateAccount';
import upsertAccountContact from '@salesforce/apex/RegistoDeInformacaoController.upsertAccountContact';
import createNewOpportunity from '@salesforce/apex/RegistoDeInformacaoController.createNewOpportunity';
import createNewCampaignMember from '@salesforce/apex/RegistoDeInformacaoController.createNewCampaignMember';
import {getCountriesStateMap, getStatesDistrictMap} from './countriesStatesAndDistrictsMapping.js';
import SystemModstamp from '@salesforce/schema/Account.SystemModstamp';

export default class RegistoDeInformacao extends LightningElement {
    resourcesLoaded = false;
    isLoading = false;
    isSearching = false;
    isSearchingContact = false;
    fernetoLogo = FERNETO_RESOURCES+'/ferneto_logo.png';

    @track toggleAccountInfo = false;
    @track accountInfoLabel = 'Mostrar Observações de Conta';

    // form variables
    error;
    campaigns;
    campaignId;
    campaignName = '-- seleccionar campanha --';
    showsCampaigns = false;
    // account
    accounts;
    account;
    accountId;
    accountName;
    contactName;
    disableAccountInput;
    disableContactInput;
    // contacts
    accountContacts;
    selectedContactId;
    contacts;
    contactId;
    updatedContact = false;
    // form
    showForm = true;   // temporary!!! set as FALSE when contacts are meant to be updated
    comercialName = '';
    phone = '';
    nif = '';
    street = '';
    city = '';
    postalCode = '';
    country = '';
    countryOptions = undefined;
    province = '';
    provinceOptions = undefined;
    countryStatesMaps = [];
    stateDistrictsMaps = [];
    district = ''
    districtOptions = undefined;
    observacoesConta = '';
    mostrarobservacoes = undefined;

    name = '';
    lastName = '';
    email = '';
    mobilePhone = '';
    priorityOptions;
    priority;
    statusOptions;
    status;
    visitPurposeOptions = [
        { label: 'Sem Informação', value: 'Sem Informação' },
        { label: 'Visita', value: 'Visita' },
        { label: 'Interesse Comercial', value: 'Interesse Comercial' },
        { label: 'Reclamação', value: 'Reclamação' }
    ];
    visitPurpose;
    showProductsOfInterest = false;
    productsOfInterest;
    observations;
    equipmentFamilyOptions;
    equipmentFamily;
    // buttons
    enableButtons = true;
    essencialFields = [];
    showConfirmationModal = false;
    idPhc ;
    accountOwner;

    renderedCallback() {
        loadStyle(this, FERNETO_RESOURCES + '/styles.css')
          .then(() => {
              this.resourcesLoaded = true;
          });
    }

    connectedCallback(){
        this.countryStatesMaps = getCountriesStateMap;
        this.stateDistrictsMaps = getStatesDistrictMap;
        this.disablePullToRefresh();
        getLastActiveCampaign()
        .then((result) => {
            this.campaigns = result;
            this.campaignId = result[result.length - 1].Id;
            this.campaignName = result[result.length - 1].Name;
            this.error = undefined;
        })
        .catch((error) => {
            this.campaigns = undefined;
        });

        this.fillPicklists();
    }

    disablePullToRefresh() {
        const disableRefresh = new CustomEvent("updateScrollSettings", {
            detail: {
                isPullToRefreshEnabled: false
            },
            bubbles: true,
            composed: true
        });
        this.dispatchEvent(disableRefresh);
    }

    fillPicklists(){
        // Priority__c
        getPickListValuesIntoList({objectType: 'Lead', selectedField:'Priority__c'})
        .then((result) => {
            if(result){
                this.priorityOptions = result;
                this.priorityOptions.forEach(priorityOption => {
                    if(priorityOption.value == '0 - Sem Informação'){
                        this.priority = priorityOption.value;
                    }
                });
            }
        })
        .catch((error) => {
            console.log(error);
            this.priorityOptions = undefined;
        });

        // InviteStatus__c
        getPickListValuesIntoList({objectType: 'CampaignMember', selectedField:'Status'})
        .then((result) => {
            if(result){
                this.statusOptions = result;
                /*this.priorityOptions.forEach(priorityOption => {
                    if(priorityOption.value == '0 - Sem Informação'){
                        this.priority = priorityOption.value;
                    }
                });*/
            }
        })
        .catch((error) => {
            console.log(error);
            this.statusOptions = undefined;
        });

        // FamiliasEquipamentos__c
        getPickListValuesIntoList({objectType: 'Lead', selectedField:'FamiliasEquipamentos__c'})
        .then((result) => {
            if(result){
                this.equipmentFamilyOptions = result;
            }
        })
        .catch((error) => {
            console.log(error);
            this.equipmentFamilyOptions = undefined;
        });

        // Account BillingCountry
        getPickListValuesIntoListWithLabels({objectType: 'User', selectedField:'CountryCode'})
        .then((result) => {
            if(result){
                this.countryOptions = result;
                console.table( this.countryOptions );
            }
        })
        .catch((error) => {
            console.log(error);
            this.countryOptions = undefined;
        });
    }
    get opportunityCloseDate(){
        let today = new Date();
        let date = new Date(today.setMonth(today.getMonth()+1));
        const month = date.getMonth()+1 < 10 ? '0'+ (date.getMonth()+1).toString() : (date.getMonth()+1).toString();
        const day =date.getDay() < 10 ? '0'+ date.getDay().toString() : date.getDay().toString();
        return date.getFullYear()+'-'+month+'-'+day;
    }

    get getCountryOptions() {
        return this.countryOptions;
    }

    toggleCampaignsSelect(){
        this.showsCampaigns = !this.showsCampaigns;
    }
    selectCampaign(event){
        event.stopPropagation();
        this.campaignId = event.target.dataset.id;
        this.campaignName = event.target.dataset.name;
        this.showsCampaigns = false;
    }
    handleAccountNameChange(event){
        // this.accountFoiEscolhida = false;
        if(event.target.value.length < 3 && event.target.value.length > 0){
            this.accounts = undefined;
        }else if(event.target.value.length > 3){
            this.accountName = event.target.value;
            if(!this.enableLeadForm){
                this.handleSearch();
            }
        }
          // temporary!!! remove comments and remove code below this line when contacts are meant to be updated
        else  if(event.target.value.length == 0){
            this.accounts = undefined;
           this.disableAccountInput = false;
           this.clearAccountData();
        }
    }

    handleContactNameChange(event){
        // this.accountFoiEscolhida = false;
        if(event.target.value.length < 3 && event.target.value.length > 0){
            this.accountContacts = undefined;
        }else if(event.target.value.length > 3){
            this.contactName = event.target.value;
            this.handleSearchContact();
        }
          // temporary!!! remove comments and remove code below this line when contacts are meant to be updated
        else  if(event.target.value.length == 0){
           this.disableContactInput = false;
           this.clearContactData();
        }
    }

    handleSearch() {
        this.isSearching = true;
        findAccounts({ searchKey: this.accountName })
        .then((result) => {
            this.accounts = result;
            this.error = undefined;
            this.isSearching = false;

        })
        .catch((error) => {
            this.error = error;
            this.accounts = undefined;
            this.isSearching = false;

        });
    }

    handleSearchContact() {
        this.isSearchingContact = true;
        findAccountsContacts({ searchKey: this.contactName ,accountId: this.accountId })
        .then((result) => {
            this.accountContacts = result;
            this.error = undefined;
            this.isSearchingContact = false;

        })
        .catch((error) => {
            this.error = error;
            this.accountContacts = undefined;
            this.isSearchingContact = false;

        });
    }

    selectAccount(event){
        // this.showLoading();
        this.accounts.forEach(account => {
            if(account.Id ==  event.target.dataset.id){
                this.accountId = account.Id;
                this.accountName = account.Name;
                this.comercialName = account.Commercial_Name__c;
                this.phone = account.Phone;
                this.nif = account.NIF__c;
                this.street = account.BillingStreet;
                this.city = account.BillingCity;
                this.province = account.BillingStateCode;
                this.postalCode = account.BillingPostalCode;
                this.country = account.BillingCountry;
                this.observacoesConta = account.Observations__c;
                this.idPhc = account.PHC_Contact_Num__c;
                this.accountOwner = account.Owner.Name;
                this.mostrarobservacoes = false;
                if(this.observacoesConta != null || this.observacoesConta != ''){
                    this.mostrarobservacoes = true;
                }
            }
        });
        this.accounts = undefined;
        this.showForm = true;
    }
    // contact
    selectContact(event){
        this.accountContacts.forEach(contact => {
            if(contact.Id == event.target.dataset.id){
                this.contactId = contact.Id;
                this.name = contact.FirstName;
                this.lastName = contact.LastName;
                this.email = contact.Email;
                this.mobilePhone = contact.MobilePhone;
            }
        });
        this.showForm = true;
        this.enableButtons = true;
        this.showContacts = false;
        this.accountContacts = undefined;
    }

    toggleFamily(event){
        this.equipmentFamilyOptions.forEach(equipmentFamilyOption => {
            if(equipmentFamilyOption.value == event.target.dataset.value){
                if(equipmentFamilyOption.selected){
                    equipmentFamilyOption.selected = false;
                    this.template.querySelector("[data-value='"+event.target.dataset.value+"']").classList.remove("selected");
                }else{
                    equipmentFamilyOption.selected = true;
                    this.template.querySelector("[data-value='"+event.target.dataset.value+"']").classList.add("selected");
                }
            }
        });
    }
    openForm(){
        this.showLoading();
        this.showContacts = false;
        this.disableAccountInput = true;
        this.showForm = true;
        this.enableButtons = true;
        this.hideLoading();
    }

    updateVariable(event){
        const variable = event.target.dataset.variable;
        const value = event.target.value;

        this[variable] = value;
        if(variable == 'name' || variable == 'lastName' || variable == 'email' || variable == 'mobilePhone'){
            this.updatedContact = true;
        }


        if(this.visitPurpose == 'Interesse Comercial'){
            this.showProductsOfInterest = true;
        }else{
            this.showProductsOfInterest = false;
        }
    }

    updateAddress(event){

        const variable = event.target.dataset.variable;
        console.log('variable:: ' + variable);
        const value = event.target.value;
        console.log('value:: ' + value);

        if(variable == 'country'){
            this.country = value;
            this.province = undefined;
            this.district = undefined;
            if(value == 'PT' || value == 'Portugal'){
                this.province = 'Portugal';
                this.districtOptions = true;
            }
            if(this.countryStatesMaps[value]){
                this.provinceOptions = this.countryStatesMaps[value];
            }else{
                this.provinceOptions = undefined;
                this.districtOptions = undefined;
                this.province = undefined;
                this.district = undefined;
                if(value == 'PT' || value == 'Portugal'){
                    this.province = 'Portugal';
                    this.districtOptions = this.stateDistrictsMaps[value];;
                }
            }
        }else  if(variable == 'province'){
            this.province = value;

            if(this.stateDistrictsMaps[value]){
                this.districtOptions = this.stateDistrictsMaps[value];
            }else{
                this.districtOptions = undefined;
                this.district = undefined;
                if(this.country == 'Portugal' || this.country == 'PT'){
                    this.districtOptions = this.stateDistrictsMaps[value];
                }
            }

        }else  if(variable == 'district'){
            this.district = value;
        }
    }
    confirm(){
        this.showConfirmationModal = true;
    }
    back(){
        this.showConfirmationModal = false;
    }
    save(){
        if(!this.campaignId){
            this.hideLoading();
            this.showNotification('Erro!' , 'É necessário indicar a campanha associada!', 'error');
            return;
         }
        this.showLoading();
          // temporary!!! remove comments and remove code below this line when contacts are meant to be updated
        // if(this.accountId){
        //     this.updateAccount();
        // }else{
            this.createLeadAndCampaignMember();
        // }
        this.updateContact();
    }

    updateContact(){
        if(this.updatedContact){
            const fields = {};
            fields['Id'] = this.contactId;
            fields['FirstName'] = this.name;
            fields['LastName'] = this.lastName;
            fields['Email'] = this.email;
            fields['MobilePhone'] = this.mobilePhone;
            const fieldsJson = JSON.stringify(fields);

            updateContacts({ contactJson: fieldsJson });
        }
    }

    // create new lead
    createLeadAndCampaignMember(){
        this.essencialFields = [];
        if(this.accountName == ''){
            this.essencialFields.push('Nome da empresa')
        }
        if(this.lastName == ''){
            this.essencialFields.push('Apelido')
        }
        if(this.nif == ''){
            this.essencialFields.push('NIF')
        }
        if(this.email == ''){
            this.essencialFields.push('Email')
        }
        if((this.phone == '' && this.mobilePhone == '')){
            this.essencialFields.push('Contacto Telefónico')
        }

        if(this.essencialFields.length > 0 && !this.showConfirmationModal){
            this.isLoading = false;
            this.showConfirmationModal = true;
            return;
        }
         // Create   the recordInput object
        const fields = {};
        fields['Company'] = this.accountName;
        fields['Responsible_Account__c'] = this.accountId;
        fields['FirstName'] = this.name;
        fields['LastName'] = this.lastName;
        fields['Phone'] = this.phone;
        fields['MobilePhone'] = this.mobilePhone;
        fields['NIF__c'] = this.nif;
        fields['Email'] = this.email;
        fields['Priority__c'] = this.priority;
        fields['ObjetivoVisita__c'] = this.visitPurpose;
        fields['ProductsOfInterest__c'] = this.productsOfInterest;
        fields['Observations__c'] = this.observations;
        fields['Street'] = this.street;
        fields['City'] = this.city;
        fields['State'] = this.district;
        fields['ProvinceDepartment__c'] = this.province;
        fields['PostalCode'] = this.postalCode;
        fields['Country'] = this.country;
        fields['Campanha__c'] = this.campaignId;
        fields['LeadSource'] = 'Feiras/Eventos';
        let equipments = '';
         this.equipmentFamilyOptions.forEach(equipmentFamilyOption => {
             if(equipmentFamilyOption.selected){
                equipments += equipmentFamilyOption.value+';';
             }

        });
        fields['FamiliasEquipamentos__c'] = equipments;

        const fieldsJson = JSON.stringify(fields);
        createNewLead({ leadJson: fieldsJson })
         .then((lead)=>{
            console.log(lead);
            if(!lead){
                this.showNotification('Erro!' , error.body.message, 'error');
                return;
            }else{
                return lead;
            }
        })
        .then((lead)=>{
            console.log(lead.Id);
            console.log(this.campaignId);
            console.log('Contacto -->');
            console.log(this.contactId);
            debugger

            createNewCampaignMember({selectedLeadId:lead.Id, selectedContactId:'', selectedCampaignId:this.campaignId, status:this.status})
            .then((campaignMember)=>{
                if(!campaignMember){
                    this.hideLoading();
                    this.showNotification('Erro!' , error.body.message, 'error');
                    return;
                }else{
                    console.log(campaignMember);
                    this.hideLoading();
                    this.clear();
                    this.handleSuccess();
                }
            })
            .catch((error) => {
                console.log(error);
                this.hideLoading();
                this.showNotification('Erro!' , error.body.message, 'error');
            });
        })
        .catch((error) => {
            console.log(error);
            this.hideLoading();
            this.showNotification('Erro!' , error.body.message, 'error');
        });

    }

    // update account
    updateAccount(){
        const fields = {};
        fields['Id'] = this.accountId;
        fields['Commercial_Name__c'] = this.comercialName;
        fields['Phone'] = this.phone;
        fields['NIF__C'] = this.pnifhone;
        fields['BillingStreet'] = this.street;
        fields['BillingCity'] = this.city;
        fields['BillingState'] = this.province;
        fields['BillingPostalCode'] = this.postalCode;

        const accountJson = JSON.stringify(fields);
        updateAccount({accountJson:accountJson})
        .then((result)=>{
            if(!result){
                this.hideLoading();
                this.showNotification('Erro!' , error.body.message, 'error');
                return;
            }else{
               return result;
            }
        })
        .then((account)=>{
            if(!account){
                this.hideLoading();
                this.showNotification('Erro!' , error.body.message, 'error');
                return;
            }else{
                this.upsertingContact();
            }
        })
        .catch((error) => {
            console.log(error);
            this.hideLoading();
            this.showNotification('Erro!' , error.body.message, 'error');
        });

    }

    // upsert account contact
    upsertingContact(){
         // Create the recordInput object
         const fields = {};
         fields['Id'] = this.contactId;
         fields['AccountId'] = this.accountId;
         fields['FirstName'] = this.name;
         fields['LastName'] = this.lastName;
         fields['MobilePhone'] = this.mobilePhone;

         const contactJson = JSON.stringify(fields);
         upsertAccountContact({ contactJson: contactJson })
        .then((result) => {
            console.log(result);
            if(!result){
                this.hideLoading();
                console.log(error);
                this.showNotification('Erro!' , error.body.message, 'error');
            }else{
                debugger
                this.contactId = result.Id;
                return result;
            }
        })
        .then(() => {
            this.createOpportunity();
        })
        .catch((error) => {
            console.log(error);
            this.showNotification('Erro!' , error.body.message, 'error');
            this.hideLoading();
        });
    }

    createOpportunity(){
        const fields = {};
        fields['AccountId'] = this.accountId;
        fields['Name'] = this.accountName +' | '+ this.name + ' '+this.lastName;
        fields['CampaignId'] = this.campaignId;
        fields['ObjectivoVisita__c'] = this.visitPurpose;
        fields['Priority__c'] = this.priority;
        fields['Observacoes__c'] = this.observations;
        fields['Primary_Contact__c'] = this.contactId;

        const opportunityJson = JSON.stringify(fields);
        createNewOpportunity({ opportunityJson: opportunityJson })
        .then((result) => {
            console.log(result);
            if(!result){
                this.hideLoading();
                console.log(error);
                this.showNotification('Erro!' , error.body.message, 'error');
                return;
            }else{
                return result;
            }
        })
        .then((opportunity) => {
            if(!opportunity){
                console.log(error);
                this.hideLoading();
                this.showNotification('Erro!' , error.body.message, 'error');
            }else{
                createNewCampaignMember({selectedLeadId:null, selectedContactId:this.contactId, selectedCampaignId:this.campaignId, status:this.status})
                .then((campaignMember)=>{
                    if(!campaignMember){
                        this.hideLoading();
                        this.showNotification('Erro!' , error.body.message, 'error');
                        return;
                    }else{
                        console.log(campaignMember);
                        this.hideLoading();
                        this.clear();
                        this.handleSuccess();
                    }
                })
                .catch((error) => {
                    console.log(error);
                    this.hideLoading();
                    this.showNotification('Erro!' , error.body.message, 'error');
                });
            }

        })
        .catch((error) => {
            console.log(error);
            this.showNotification('Erro!' , error.body.message, 'error');
            this.hideLoading();
        });

    }

    // general functions
    clear(){
        this.showLoading();
        // this.enableButtons = false; temporary!!! remove comments in this line when contacts are meant to be updated   -->
        // this.showForm = false;
        this.showConfirmationModal = false;
        this.clearAccountData();
        this.clearContactData();
        this.clearForm();
        this.hideLoading();
    }

    clearAccountData(){
        this.comercialName = undefined;
        this.phone = undefined;
        this.nif = undefined;
        this.street = undefined;
        this.city = undefined;
        this.province = undefined;
        this.postalCode = undefined;
        this.country = undefined;
        //this.countryStatesMaps = undefined;
        //this.stateDistrictsMaps = undefined;
        this.observacoesConta = undefined;
        this.mostrarobservacoes = undefined;

        this.accountId = undefined;
        this.accountName = undefined;
        this.disableAccountInput = false;
        this.accounts;
    }

    clearContactData(){
        this.name = undefined;
        this.lastName = undefined;
        this.email = undefined;
        this.mobilePhone = undefined;

        this.accountContacts = undefined;
        this.contactName = undefined;
        this.contactId = undefined;
        this.disableContactInput = false;
    }

    clearContactsData(){
        this.contacts = undefined;
        this.contactId = undefined;
    }
    clearForm(){
        this.name = undefined;
        this.lastName = undefined;
        this.email = undefined;
        this.mobilePhone = undefined;
        this.priority = undefined;
        this.status = undefined;
        this.visitPurpose = undefined;
        this.followUp = undefined;
        this.showProductsOfInterest = false;
        this.productsOfInterest = undefined;
        this.accounts = undefined;
        //this.countryStatesMaps = undefined;
        //this.stateDistrictsMaps = undefined;
        this.provinceOptions = undefined;
        this.districtOptions = undefined;
        this.province = undefined;
        this.district = undefined;
        this.observations = undefined;
        this.equipmentFamilyOptions.forEach(equipmentFamilyOption => {
            equipmentFamilyOption.selected = false;
            let element = this.template.querySelector("[data-value='"+equipmentFamilyOption.value+"']");
            if (!!element) {
                element.classList.remove("selected");
            }

        });
    }
    showLoading(){
        this.isLoading = true;
    }
    hideLoading(){
        this.isLoading =false;
    }
    handleError(){
        this.hideLoading();
        this.showNotification('Erro!', 'Occorreu um erro inesperado, por favor tente novamente. Se o erro persistir contacte o administrador do sistema.', 'error');
    }
    handleSuccess(){
        this.hideLoading();
        this.showNotification('Sucesso!', 'Registo(s) atualizado(s)/criado(s) com sucesso!', 'success');
        this.clear();
    }
    showNotification(title ,message ,variant) {
        const evt = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant,
        });
        this.dispatchEvent(evt);
    }
    toggleAccountDescription(event) {
        const label = event.target.label;
        if (label === 'Mostrar Observações de Conta') {
            this.accountInfoLabel = 'Esconder Observações de Conta';
            this.toggleAccountInfo = true;
        } else if (label === 'Esconder Observações de Conta') {
            this.accountInfoLabel = 'Mostrar Observações de Conta';
            this.toggleAccountInfo = false;
        }
    }
}