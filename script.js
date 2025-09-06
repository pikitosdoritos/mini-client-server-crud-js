const dataItems = [
    'Admin',
    'Blog',
    'Contact'
]

showItems();
prepareForm();
prepareList();

function prepareForm(){
    const form = document.querySelector('form');

    form.onsubmit = handleSubmit;
}

function prepareList(){
    const list = document.querySelector('ul');

    list.onclick = handleItemClicked;
    // list.onmouseout = handleMouseBlur;
}

function handleItemClicked(e){
    const btn = e.target.closest('button');

    if (!btn) return;

    const li = btn.closest('li');
    const i = getIndex(li);

    if (btn.classList.contains('delete')){
        deleteItem(i);  
        showItems();    
    } else if (btn.classList.contains('edit')) {
        allowEditingItem(i);
    }
}

function getIndex(li){
    const list = li.closest('ul');
    const items = Array.from(list.children);

    return items.indexOf(li);
}

function deleteItem(i){
    dataItems.splice(i, 1);
}

function allowEditingItem(i){
    const ul = document.querySelector('ul');
    const li = ul.children[i];
    const str = dataItems[i];
    const form = buildEditForm(str);
    
    li.replaceChildren(form);
}

function buildEditForm(str) {
    const form = document.createElement('form');
    const input = document.createElement('input');
    const saveBtn = document.createElement('button')
    const cancelBtn = document.createElement('button')

    form.action = 'javascript:';
    form.onsubmit = handleSubmitRename;

    input.value = str;
    input.name = 'item';

    saveBtn.append('Save');
    saveBtn.classList.add('save');
    cancelBtn.append('Cancel');
    cancelBtn.classList.add('cancel');
    form.append(input, ' ', saveBtn, ' ', cancelBtn);
    
    return form;
}

function handleSubmit(e){
    const form = e.target;
    const input = form.string;
    const str = input.value;

    addItem(str);
    showItems();
    form.reset();
}

function handleSubmitRename(e){
    const form = e.target;
    const btn = e.submitter;
    const str = form.item.value;
    const li = form.closest('li');
    const i = getIndex(li);

    if (btn.matches('.save')){
        updateItem(i, str);
        showItems();
    } else if (btn.matches('.cancel')){
        showItems();
    }
    
    return false;
}

function addItem(str){
    dataItems.push(str)
}

function updateItem(i, str){
    dataItems[i] = str;
}

function showItems(){
    const ul = document.querySelector('ul');
    const items = dataItems.map(buildItem);

    ul.replaceChildren(...items);
}

function buildItem(item){
    const li = document.createElement('li');
    const delBtn = document.createElement('button');
    const editBtn = document.createElement('button');

    li.textContent = item;
    li.append(' ', delBtn, ' ', editBtn);
    
    delBtn.append('Delete');
    delBtn.classList.add('delete');
    editBtn.append('Edit')
    editBtn.classList.add('edit')

    return li;
}